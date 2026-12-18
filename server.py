"""
Onkar Talekar Portfolio - Production Static + SQLite Database Server
Runs out-of-the-box with Python 3 standard library (no external packages needed).
Stores all portfolio content, uploaded Resume PDF, and hashed Admin password in SQLite (portfolio.db).
"""

from datetime import datetime, timezone
import hashlib
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import socket
import sqlite3
import threading
from urllib.parse import parse_qs, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.environ.get("PORTFOLIO_DB_PATH", os.path.join(BASE_DIR, "portfolio.db"))
HOST = "0.0.0.0"
PORT = int(os.environ.get("PORT", "8080"))
DEFAULT_ADMIN_PASSWORD = os.environ.get("ADMIN_DEFAULT_PASSWORD", "Onkar23@")

PROTECTED_FILES = {"portfolio.db", "portfolio.db-wal", "portfolio.db-shm", "server.py"}
db_lock = threading.Lock()


def utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def hash_password(plain_text: str) -> str:
    return hashlib.sha256(plain_text.strip().encode("utf-8")).hexdigest()


def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn


def init_database() -> None:
    with db_lock:
        conn = get_db_connection()
        try:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS portfolio_content (
                    id INTEGER PRIMARY KEY CHECK (id = 1),
                    data_json TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS portfolio_resume (
                    id INTEGER PRIMARY KEY CHECK (id = 1),
                    resume_pdf TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
                """
            )
            conn.execute(
                """
                CREATE TABLE IF NOT EXISTS admin_auth (
                    id INTEGER PRIMARY KEY CHECK (id = 1),
                    password_hash TEXT NOT NULL,
                    updated_at TEXT NOT NULL
                )
                """
            )

            existing_auth = conn.execute("SELECT id FROM admin_auth WHERE id = 1").fetchone()
            if not existing_auth:
                conn.execute(
                    "INSERT INTO admin_auth (id, password_hash, updated_at) VALUES (1, ?, ?)",
                    (hash_password(DEFAULT_ADMIN_PASSWORD), utc_now_iso()),
                )
            conn.commit()
        finally:
            conn.close()


class PortfolioRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def send_json(self, status_code: int, payload: dict) -> None:
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self) -> dict:
        content_length = int(self.headers.get("Content-Length", "0") or "0")
        if content_length <= 0:
            return {}
        raw = self.rfile.read(content_length)
        return json.loads(raw.decode("utf-8"))

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # Protect internal database/server files from direct HTTP access
        filename = os.path.basename(path.rstrip("/"))
        if filename in PROTECTED_FILES:
            self.send_json(403, {"ok": False, "error": "Access denied"})
            return

        if path == "/api/health":
            with db_lock:
                conn = get_db_connection()
                try:
                    row = conn.execute("SELECT updated_at FROM portfolio_content WHERE id = 1").fetchone()
                    self.send_json(
                        200,
                        {
                            "ok": True,
                            "database": "SQLite",
                            "dbFile": os.path.basename(DB_PATH),
                            "updatedAt": row["updated_at"] if row else None,
                        },
                    )
                finally:
                    conn.close()
            return

        if path == "/api/portfolio":
            query = parse_qs(parsed.query)
            since = (query.get("since") or [None])[0]
            with db_lock:
                conn = get_db_connection()
                try:
                    content_row = conn.execute(
                        "SELECT data_json, updated_at FROM portfolio_content WHERE id = 1"
                    ).fetchone()
                    resume_row = conn.execute(
                        "SELECT resume_pdf, updated_at FROM portfolio_resume WHERE id = 1"
                    ).fetchone()

                    if not content_row:
                        self.send_json(200, {"ok": True, "initialized": False})
                        return

                    latest_updated = content_row["updated_at"]
                    if resume_row and resume_row["updated_at"] > latest_updated:
                        latest_updated = resume_row["updated_at"]

                    if since and since == latest_updated:
                        self.send_json(
                            200,
                            {
                                "ok": True,
                                "initialized": True,
                                "unchanged": True,
                                "updatedAt": latest_updated,
                            },
                        )
                        return

                    content_data = json.loads(content_row["data_json"])
                    resume_pdf = resume_row["resume_pdf"] if resume_row else None
                    self.send_json(
                        200,
                        {
                            "ok": True,
                            "initialized": True,
                            "unchanged": False,
                            "content": content_data,
                            "resumePdf": resume_pdf,
                            "updatedAt": latest_updated,
                        },
                    )
                finally:
                    conn.close()
            return

        # Serve static files
        super().do_GET()

    def do_POST(self):
        self._handle_write_request()

    def do_PUT(self):
        self._handle_write_request()

    def _handle_write_request(self):
        parsed = urlparse(self.path)
        path = parsed.path

        try:
            body = self.read_json_body()
        except Exception as exc:
            self.send_json(400, {"ok": False, "error": f"Invalid JSON: {exc}"})
            return

        if path == "/api/portfolio":
            content = body.get("content")
            if not isinstance(content, dict):
                self.send_json(400, {"ok": False, "error": "Missing portfolio content object"})
                return

            resume_pdf = body.get("resumePdf")
            seed_only = bool(body.get("seedOnly", False))
            now_iso = utc_now_iso()
            content["_lastUpdated"] = now_iso

            with db_lock:
                conn = get_db_connection()
                try:
                    existing = conn.execute("SELECT id FROM portfolio_content WHERE id = 1").fetchone()
                    if seed_only and existing:
                        self.send_json(200, {"ok": True, "seeded": False})
                        return

                    conn.execute(
                        """
                        INSERT INTO portfolio_content (id, data_json, updated_at)
                        VALUES (1, ?, ?)
                        ON CONFLICT(id) DO UPDATE SET
                            data_json = excluded.data_json,
                            updated_at = excluded.updated_at
                        """,
                        (json.dumps(content), now_iso),
                    )

                    if resume_pdf is not None:
                        conn.execute(
                            """
                            INSERT INTO portfolio_resume (id, resume_pdf, updated_at)
                            VALUES (1, ?, ?)
                            ON CONFLICT(id) DO UPDATE SET
                                resume_pdf = excluded.resume_pdf,
                                updated_at = excluded.updated_at
                            """,
                            (str(resume_pdf), now_iso),
                        )

                    conn.commit()
                    try:
                        merged_for_json = dict(content)
                        if "profile" in merged_for_json and resume_pdf is not None:
                            merged_for_json["profile"] = dict(merged_for_json["profile"])
                            merged_for_json["profile"]["resumePdf"] = str(resume_pdf)
                        with open(os.path.join(BASE_DIR, "portfolio-data.json"), "w", encoding="utf-8") as f:
                            json.dump(merged_for_json, f, indent=2, ensure_ascii=False)
                    except Exception:
                        pass
                    self.send_json(200, {"ok": True, "updatedAt": now_iso})
                finally:
                    conn.close()
            return

        if path == "/api/auth/verify":
            password = str(body.get("password", "")).strip()
            if not password:
                self.send_json(200, {"ok": True, "valid": False})
                return

            entered_hash = hash_password(password)
            with db_lock:
                conn = get_db_connection()
                try:
                    row = conn.execute("SELECT password_hash FROM admin_auth WHERE id = 1").fetchone()
                    stored_hash = row["password_hash"] if row else hash_password(DEFAULT_ADMIN_PASSWORD)
                    self.send_json(200, {"ok": True, "valid": entered_hash == stored_hash})
                finally:
                    conn.close()
            return

        if path == "/api/auth/change-password":
            curr_pass = str(body.get("currentPassword", "")).strip()
            new_pass = str(body.get("newPassword", "")).strip()
            if not new_pass:
                self.send_json(400, {"ok": False, "error": "New password cannot be empty"})
                return

            curr_hash = hash_password(curr_pass)
            new_hash = hash_password(new_pass)
            now_iso = utc_now_iso()

            with db_lock:
                conn = get_db_connection()
                try:
                    row = conn.execute("SELECT password_hash FROM admin_auth WHERE id = 1").fetchone()
                    stored_hash = row["password_hash"] if row else hash_password(DEFAULT_ADMIN_PASSWORD)
                    if curr_hash != stored_hash:
                        self.send_json(401, {"ok": False, "error": "Current password is incorrect!"})
                        return

                    conn.execute(
                        """
                        INSERT INTO admin_auth (id, password_hash, updated_at)
                        VALUES (1, ?, ?)
                        ON CONFLICT(id) DO UPDATE SET
                            password_hash = excluded.password_hash,
                            updated_at = excluded.updated_at
                        """,
                        (new_hash, now_iso),
                    )
                    conn.commit()
                    try:
                        with open(os.path.join(BASE_DIR, "portfolio-auth.json"), "w", encoding="utf-8") as f:
                            json.dump({"passwordHash": new_hash, "updatedAt": now_iso}, f, indent=2)
                    except Exception:
                        pass
                    self.send_json(200, {"ok": True, "updatedAt": now_iso})
                finally:
                    conn.close()
            return

        if path == "/api/auth/reset-password":
            new_pass = str(body.get("newPassword", "")).strip()
            if not new_pass:
                self.send_json(400, {"ok": False, "error": "New password cannot be empty"})
                return

            new_hash = hash_password(new_pass)
            now_iso = utc_now_iso()
            with db_lock:
                conn = get_db_connection()
                try:
                    conn.execute(
                        """
                        INSERT INTO admin_auth (id, password_hash, updated_at)
                        VALUES (1, ?, ?)
                        ON CONFLICT(id) DO UPDATE SET
                            password_hash = excluded.password_hash,
                            updated_at = excluded.updated_at
                        """,
                        (new_hash, now_iso),
                    )
                    conn.commit()
                    try:
                        with open(os.path.join(BASE_DIR, "portfolio-auth.json"), "w", encoding="utf-8") as f:
                            json.dump({"passwordHash": new_hash, "updatedAt": now_iso}, f, indent=2)
                    except Exception:
                        pass
                    self.send_json(200, {"ok": True, "updatedAt": now_iso})
                finally:
                    conn.close()
            return

        self.send_json(404, {"ok": False, "error": "API endpoint not found"})


def get_lan_ip() -> str:
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.connect(("8.8.8.8", 80))
        ip = sock.getsockname()[0]
        sock.close()
        return ip
    except Exception:
        return "127.0.0.1"


class DualStackHTTPServer(ThreadingHTTPServer):
    address_family = socket.AF_INET6

    def server_bind(self):
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


if __name__ == "__main__":
    init_database()
    try:
        server = DualStackHTTPServer(("::", PORT), PortfolioRequestHandler)
    except OSError:
        server = ThreadingHTTPServer((HOST, PORT), PortfolioRequestHandler)
    lan_ip = get_lan_ip()
    print(f"SQLite Database ready: {DB_PATH}")
    print(f"Local URL : http://localhost:{PORT}/index.html")
    print(f"Admin URL : http://localhost:{PORT}/admin.html")
    print(f"LAN URL   : http://{lan_ip}:{PORT}/index.html")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server.server_close()
