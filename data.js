/* ==========================================================================
   ONKAR TALEKAR - PORTFOLIO CENTRAL DATA STORE & FIREBASE REALTIME SYNC
   ========================================================================== */

const defaultPortfolioData = {
  profile: {
    name: "Onkar Talekar",
    tagline: "Artificial Intelligence & Data Science Student",
    location: "Nashik, Maharashtra",
    expertise: "AI/ML & Web Systems",
    email: "onkartalekar23@gmail.com",
    github: "https://github.com/onkartalekar23",
    linkedin: "https://www.linkedin.com/in/onkar-talekar-497958360",
    whatsapp: "https://wa.me/qr/753CYNANVRCJO1",
    instagram: "https://www.instagram.com/_onkar_talekar_",
    resumePdf: "Onkar Resume Latest (1)_compressed.pdf",
    professionalSummary: "AI & Data Science undergraduate with a Diploma in Computer Engineering and hands-on industrial experience in C, C++, Java, Python, and Full-Stack Web Development. Focused on engineering data-driven and web-based intelligent software solutions.",
    aboutSubtitle: "Bridging Artificial Intelligence, Data Analytics, and Web Development",
    aboutHeadline: "Passionate Technologist & AI Enthusiast",
    aboutPhoto: "onkar.png",
    bioParagraph1: "Hi, I’m Onkar Talekar — a Computer Engineering diploma graduate currently pursuing a degree in Artificial Intelligence & Data Science (AIDS). I have a strong passion for building clean, modern, and responsive web applications while exploring the practical applications of AI and data-driven technologies.",
    bioParagraph2: "During my diploma, I developed a solid foundation in core programming, web design, and algorithmic problem-solving. Currently through my AIDS degree and hands-on industrial internships, I am gaining experience with Python, data preprocessing, NumPy, Pandas, machine learning concepts, and full-stack web technologies like HTML, CSS, JavaScript, and Django.",
    bioParagraph3: "I enjoy turning ideas into real-world digital solutions and focus on user-friendly design, performance, and mobile responsiveness. My goal is to grow as a skilled developer, contribute to impactful projects, and build intelligent solutions that solve real problems."
  },

  aboutTags: [
    { id: "at1", name: "Python Developer" },
    { id: "at2", name: "AI & Data Science Student" },
    { id: "at3", name: "Frontend Specialist" },
    { id: "at4", name: "Data Analytics" },
    { id: "at5", name: "Creative Problem Solver" }
  ],

  education: [
    { id: "e1", degree: "B.E. in Artificial Intelligence and Data Science", duration: "2022–2025" },
    { id: "e2", degree: "Diploma in Computer Engineering", duration: "2022–2025" },
    { id: "e3", degree: "Secondary School Certificate (SSC)", duration: "2021–2022" }
  ],

  techStack: [
    { id: "ts1", category: "Programming Languages", name: "Python", proficiency: 75 },
    { id: "ts2", category: "Programming Languages", name: "C", proficiency: 85 },
    { id: "ts3", category: "Programming Languages", name: "C++", proficiency: 80 },
    { id: "ts4", category: "Programming Languages", name: "JavaScript", proficiency: 65 },
    { id: "ts5", category: "Programming Languages", name: "SQL", proficiency: 40 },
    { id: "ts6", category: "Data & Visualization", name: "NumPy", proficiency: 75 },
    { id: "ts7", category: "Data & Visualization", name: "Pandas", proficiency: 65 },
    { id: "ts8", category: "Data & Visualization", name: "Power BI", proficiency: 40 },
    { id: "ts9", category: "Data & Visualization", name: "Matplotlib", proficiency: 45 },
    { id: "ts10", category: "Tools & Ecosystem", name: "VS Code", proficiency: 90 },
    { id: "ts11", category: "Tools & Ecosystem", name: "GitHub & Git", proficiency: 70 },
    { id: "ts12", category: "Tools & Ecosystem", name: "Linux", proficiency: 60 },
    { id: "ts13", category: "Tools & Ecosystem", name: "Anaconda", proficiency: 60 }
  ],

  keyProjectsShowcase: [
    { id: "kp1", title: "Drug Recommendation System & Government Scheme Assistant" },
    { id: "kp2", title: "Interactive Personal AI Portfolio Website" },
    { id: "kp3", title: "Online Resume Creator Generator" },
    { id: "kp4", title: "Tours & Travels Booking Platform" },
    { id: "kp5", title: "CS Cake Shop E-commerce Interface" }
  ],

  coreSkillsShowcase: [
    { id: "cs1", name: "HTML5" },
    { id: "cs2", name: "CSS3" },
    { id: "cs3", name: "JavaScript" },
    { id: "cs4", name: "React" },
    { id: "cs5", name: "Python" },
    { id: "cs6", name: "Java" },
    { id: "cs7", name: "C" },
    { id: "cs8", name: "C++" },
    { id: "cs9", name: "PyTorch" },
    { id: "cs10", name: "Django" },
    { id: "cs11", name: "MySQL" },
    { id: "cs12", name: "VB.Net" }
  ],

  projects: [
    {
      id: "p1",
      title: "Drug Recommendation & Govt Assistant",
      description: "Machine Learning powered health platform predicting diseases, recommending medications, and suggesting relevant government healthcare schemes.",
      image: "medicare.png",
      tags: ["Python", "Machine Learning", "Healthcare Tech"],
      demoLink: "https://onkartalekar23.github.io/Mediconnect/"
    },
    {
      id: "p2",
      title: "Interactive AI Portfolio Website",
      description: "A luxury responsive portfolio built with modern dark glassmorphism, dynamic animations, interactive studio, and lightbox previews.",
      image: "webprofile.png",
      tags: ["HTML5", "CSS Glassmorphism", "JavaScript"],
      demoLink: "https://onkartalekar0.github.io/Profile-Website/"
    },
    {
      id: "p3",
      title: "Resume Creator Web App",
      description: "An online resume generator enabling users to construct, format, and download professional resumes effortlessly.",
      image: "resumeweb.png",
      tags: ["JavaScript", "HTML/CSS", "Generator"],
      demoLink: "https://onkartalekar23.github.io/Resume-Creater-Website/"
    }
  ],

  projectGallery: [
    { id: "pg1", title: "Cake Shop Project", image: "cake.jpeg" },
    { id: "pg2", title: "Gov Schemes Project", image: "gov.png" },
    { id: "pg3", title: "Tours & Travels Project", image: "flower.jpeg" },
    { id: "pg4", title: "Drug Analytics UI", image: "drug.png" }
  ],

  skills: [
    { id: "s1", name: "HTML5", icon: "html.png" },
    { id: "s2", name: "CSS3", icon: "css.png" },
    { id: "s3", name: "JavaScript", icon: "js.png" },
    { id: "s4", name: "React", icon: "react.png" },
    { id: "s5", name: "Python", icon: "python.png" },
    { id: "s6", name: "Java", icon: "java.png" },
    { id: "s7", name: "C", icon: "c.png" },
    { id: "s8", name: "C++", icon: "c++.png" },
    { id: "s9", name: "PyTorch", icon: "pytorch.png" },
    { id: "s10", name: "Django", icon: "Django.png" },
    { id: "s11", name: "MySQL", icon: "mysql.png" },
    { id: "s12", name: "VB.Net", icon: "vb.png" }
  ],

  certifications: [
    {
      id: "c1",
      title: "SQL For Data Analytics – Simplilearn",
      description: "Real-world data analysis, complex aggregations, joins, and database analytics workflows.",
      image: "onkarsqlda.jpg"
    },
    {
      id: "c2",
      title: "SQL for Data Science – Simplilearn",
      description: "Advanced SQL techniques, subqueries, window functions, and analytics query optimization.",
      image: "onkarsqlds.jpg"
    },
    {
      id: "c3",
      title: "Generative AI Fundamentals – Simplilearn",
      description: "Foundations of GenAI, prompt engineering techniques, and AI integration in software.",
      image: "onkargai.jpg"
    },
    {
      id: "c4",
      title: "Python for Beginners – Simplilearn",
      description: "Core Python programming, control structures, data structures, and automation scripting.",
      image: "onkarpyb.jpg"
    },
    {
      id: "c5",
      title: "Google Cloud AI Innovation – Simplilearn",
      description: "Introduction to Google Cloud AI services, cloud machine learning models, and deployment.",
      image: "onkarclud.jpg"
    },
    {
      id: "c6",
      title: "KLiC Diploma (C, C++ & Java)",
      description: "Awarded diploma after completing comprehensive courses in C, C++, and Java programming.",
      image: "onkardiploma.jpg"
    },
    {
      id: "c7",
      title: "KLiC Certificate in C Programming",
      description: "Fundamental C programming concepts, memory pointers, logic structures, and core coding principles.",
      image: "onkarc.jpg"
    },
    {
      id: "c8",
      title: "KLiC Certificate in C++ Programming (91%)",
      description: "Hands-on training in object-oriented programming, classes, inheritance, polymorphism, and mini-projects.",
      image: "onkarc++.jpg"
    },
    {
      id: "c9",
      title: "KLiC Certificate in Java Programming",
      description: "Core Java programming, object-oriented concepts, exception handling, and application development.",
      image: "onkarjava.jpg"
    },
    {
      id: "c10",
      title: "Full Stack Python & Django Training",
      description: "6-week industrial training in Python backend development, Django framework, and web application logic.",
      image: "onkartranning.jpg"
    },
    {
      id: "c11",
      title: "JavaScript Certification – STP Education",
      description: "3-month intensive JavaScript training covering dynamic DOM manipulation and front-end programming.",
      image: "Onkarjs.jpg"
    },
    {
      id: "c12",
      title: "CSS Certification – STP Education",
      description: "Web page styling, responsive design layouts, grid & flexbox systems, and UI animation fundamentals.",
      image: "Onkarcss.jpg"
    }
  ],

  internships: [
    {
      id: "i1",
      role: "Data Analytics Intern",
      company: "TechnoHacks Solutions Pvt. Ltd., Nashik",
      duration: "Jan 2026 – Feb 2026",
      points: [
        "Performed data cleaning and statistical analysis using Excel, Python, and Power BI.",
        "Built interactive analytics dashboards and calculated KPIs using DAX queries.",
        "Analyzed Retail, HR, Academic, and COVID-19 datasets to generate business insights."
      ]
    },
    {
      id: "i2",
      role: "Full Stack Python Development Intern",
      company: "Sumago Infotech Pvt. Ltd., Nashik",
      duration: "June 2024 – July 2024",
      points: [
        "Engineered web modules using Python, Django, and modern web stack.",
        "Implemented database integration, backend logic, and user authentication."
      ]
    }
  ]
};

const STORAGE_KEY_DATA = "onkar_portfolio_data";
const STORAGE_KEY_RESUME = "onkar_portfolio_resume_pdf";
const STORAGE_KEY_AUTH_HASH = "onkar_admin_password_hash";
const STORAGE_KEY_AUTH_UPDATED = "onkar_admin_auth_updated";
const STORAGE_KEY_GH_TOKEN = "onkar_github_token";
const STORAGE_KEY_GH_CFG = "onkar_github_repo_cfg";
const DEFAULT_ADMIN_PASSWORD_PLAIN = "Onkar23@";

// Optional external backend URL (leave empty when serving via server.py or GitHub Pages)
const API_BASE_URL = (typeof window !== "undefined" && window.PORTFOLIO_API_BASE) ? window.PORTFOLIO_API_BASE.replace(/\/$/, "") : "";

let inMemoryPortfolioData = null;
let lastAppliedCloudUpdatedAt = null;
let isSyncRequestActive = false;
let isPushingData = false;
let syncTimerId = null;
let detectedMode = null; // "sqlite" | "github"
let latestGithubAuthHash = null;
let latestGithubAuthUpdatedAt = null;

window.dbConnectionState = {
  status: "connecting",
  message: "Connecting to live database..."
};

function setDbConnectionState(status, message) {
  window.dbConnectionState = { status, message };
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("dbStatusChanged", { detail: window.dbConnectionState }));
  }
}

/* ==========================================================================
   DATA NORMALIZATION & DEFAULTS
   ========================================================================== */
function normalizeTechCategories(data) {
  if (data && Array.isArray(data.techStack)) {
    data.techStack.forEach(item => {
      if (item.proficiency === undefined && item.level !== undefined) {
        item.proficiency = item.level;
      }
      if (item.category) {
        const cat = item.category.trim();
        if (cat.toLowerCase().includes("lang")) {
          item.category = "Programming Languages";
        } else if (cat.toLowerCase().includes("data") || cat.toLowerCase().includes("vis")) {
          item.category = "Data & Visualization";
        } else if (cat.toLowerCase().includes("tool") || cat.toLowerCase().includes("eco")) {
          item.category = "Tools & Ecosystem";
        } else if (cat.toLowerCase().includes("frame") || cat.toLowerCase().includes("web")) {
          item.category = "Frameworks & Web";
        }
      }
    });
  }
  return data;
}

function cloneDefaultData() {
  return JSON.parse(JSON.stringify(defaultPortfolioData));
}

function ensureDataDefaults(parsed) {
  if (!parsed || typeof parsed !== "object") parsed = cloneDefaultData();
  if (!parsed.profile || typeof parsed.profile !== "object") {
    parsed.profile = { ...defaultPortfolioData.profile };
  }

  const profileKeys = Object.keys(defaultPortfolioData.profile);
  profileKeys.forEach(k => {
    if (!parsed.profile[k]) {
      parsed.profile[k] = defaultPortfolioData.profile[k];
    }
  });

  const arrayKeys = [
    "projects",
    "skills",
    "certifications",
    "techStack",
    "aboutTags",
    "education",
    "internships",
    "keyProjectsShowcase",
    "coreSkillsShowcase",
    "projectGallery"
  ];

  arrayKeys.forEach(key => {
    if (!Array.isArray(parsed[key]) || parsed[key].length === 0) {
      parsed[key] = JSON.parse(JSON.stringify(defaultPortfolioData[key]));
    }
  });

  return normalizeTechCategories(parsed);
}

/* ==========================================================================
   LOCAL CACHE HELPERS (FAST DISPLAY CACHE ONLY - DB IS SOURCE OF TRUTH)
   ========================================================================== */
function writeLocalCache(data) {
  inMemoryPortfolioData = data;
  try {
    const resumeVal = data?.profile?.resumePdf || "";
    const copy = JSON.parse(JSON.stringify(data));
    if (resumeVal.startsWith("data:")) {
      // Keep large base64 PDFs in their own key so main portfolio cache never fails quota
      try {
        localStorage.setItem(STORAGE_KEY_RESUME, resumeVal);
      } catch (e) {}
      copy.profile.resumePdf = "__IN_RESUME_CACHE__";
    } else {
      try {
        localStorage.removeItem(STORAGE_KEY_RESUME);
      } catch (e) {}
    }
    localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(copy));
  } catch (e) {
    console.warn("Local cache write notice:", e);
  }
}

function readLocalCache() {
  if (inMemoryPortfolioData) {
    return ensureDataDefaults(JSON.parse(JSON.stringify(inMemoryPortfolioData)));
  }
  try {
    const stored = localStorage.getItem(STORAGE_KEY_DATA);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed?.profile?.resumePdf === "__IN_RESUME_CACHE__") {
        const cachedPdf = localStorage.getItem(STORAGE_KEY_RESUME);
        parsed.profile.resumePdf = cachedPdf || defaultPortfolioData.profile.resumePdf;
      }
      return ensureDataDefaults(parsed);
    }
  } catch (e) {
    console.error("Error parsing cached portfolio data:", e);
  }
  return ensureDataDefaults(cloneDefaultData());
}

function getPortfolioData() {
  return readLocalCache();
}

/* ==========================================================================
   HYBRID LIVE DATABASE ENGINE (GITHUB PAGES REPO DB + LOCAL SQLITE SERVER)
   ========================================================================== */
function getApiUrl(path) {
  return API_BASE_URL + path;
}

function isFileProtocol() {
  return typeof window !== "undefined" && window.location && window.location.protocol === "file:" && !API_BASE_URL;
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin);
}

function getGithubConfig() {
  let saved = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_GH_CFG);
    if (raw) saved = JSON.parse(raw);
  } catch (e) {}

  let autoOwner = "onkartalekar23";
  let autoRepo = "My-Profile-Website";
  if (typeof window !== "undefined" && window.location) {
    const host = window.location.hostname || "";
    if (host.endsWith(".github.io")) {
      autoOwner = host.split(".")[0];
      const parts = (window.location.pathname || "/").split("/").filter(Boolean);
      if (parts.length > 0 && !parts[0].toLowerCase().endsWith(".html")) {
        autoRepo = parts[0];
      } else {
        autoRepo = `${autoOwner}.github.io`;
      }
    }
  }

  return {
    owner: (saved && saved.owner) ? saved.owner.trim() : autoOwner,
    repo: (saved && saved.repo) ? saved.repo.trim() : autoRepo,
    branch: (saved && saved.branch) ? saved.branch.trim() : "main"
  };
}

function setGithubConfig(cfg) {
  try {
    localStorage.setItem(STORAGE_KEY_GH_CFG, JSON.stringify({
      owner: (cfg.owner || "").trim(),
      repo: (cfg.repo || "").trim(),
      branch: (cfg.branch || "main").trim() || "main"
    }));
  } catch (e) {}
}

function getGithubToken() {
  try {
    return (localStorage.getItem(STORAGE_KEY_GH_TOKEN) || "").trim();
  } catch (e) {
    return "";
  }
}

function setGithubToken(token) {
  try {
    const clean = (token || "").trim();
    if (clean) {
      localStorage.setItem(STORAGE_KEY_GH_TOKEN, clean);
    } else {
      localStorage.removeItem(STORAGE_KEY_GH_TOKEN);
    }
  } catch (e) {}
}

async function detectStorageMode() {
  if (detectedMode) return detectedMode;
  if (isFileProtocol()) {
    detectedMode = "file";
    return detectedMode;
  }

  try {
    const res = await fetch(getApiUrl("/api/health"), { cache: "no-store" });
    if (res.ok) {
      const data = await res.json().catch(() => null);
      if (data && data.ok && data.database === "SQLite") {
        detectedMode = "sqlite";
        return detectedMode;
      }
    }
  } catch (e) {}

  detectedMode = "github";
  return detectedMode;
}

function splitPayloadForDb(normalized) {
  const contentPayload = JSON.parse(JSON.stringify(normalized));
  const resumePdf = contentPayload.profile.resumePdf || defaultPortfolioData.profile.resumePdf;
  const isBase64Pdf = typeof resumePdf === "string" && resumePdf.startsWith("data:");
  if (isBase64Pdf) {
    contentPayload.profile.resumePdf = "__STORED_IN_RESUME_TABLE__";
  }
  return { contentPayload, resumePdf };
}

function notifyPortfolioUpdated(source) {
  if (typeof renderDynamicPortfolioData === "function") {
    try {
      renderDynamicPortfolioData();
    } catch (e) {
      console.error("Render error:", e);
    }
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolioDataUpdated", { detail: { source } }));
  }
}

async function fetchJsonQuiet(url) {
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  }
}

async function fetchGithubState() {
  const cfg = getGithubConfig();
  const ts = Date.now();
  const rawBase = `https://raw.githubusercontent.com/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/${encodeURIComponent(cfg.branch)}`;

  const [localJson, rawJson, localAuth, rawAuth] = await Promise.all([
    fetchJsonQuiet(`./portfolio-data.json?t=${ts}`),
    fetchJsonQuiet(`${rawBase}/portfolio-data.json?t=${ts}`),
    fetchJsonQuiet(`./portfolio-auth.json?t=${ts}`),
    fetchJsonQuiet(`${rawBase}/portfolio-auth.json?t=${ts}`)
  ]);

  // Pick newest auth hash across local/raw/cache
  const authCandidates = [localAuth, rawAuth].filter(a => a && a.passwordHash);
  authCandidates.sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
  if (authCandidates.length > 0) {
    const bestAuth = authCandidates[0];
    const bestAuthTime = new Date(bestAuth.updatedAt || 0).getTime();
    let cachedTime = 0;
    try {
      cachedTime = new Date(localStorage.getItem(STORAGE_KEY_AUTH_UPDATED) || 0).getTime();
    } catch (e) {}
    if (!cachedTime || bestAuthTime >= cachedTime) {
      latestGithubAuthHash = bestAuth.passwordHash;
      latestGithubAuthUpdatedAt = bestAuth.updatedAt || null;
      try {
        localStorage.setItem(STORAGE_KEY_AUTH_HASH, latestGithubAuthHash);
        if (latestGithubAuthUpdatedAt) localStorage.setItem(STORAGE_KEY_AUTH_UPDATED, latestGithubAuthUpdatedAt);
      } catch (e) {}
    }
  }

  // Pick newest portfolio data across local ./portfolio-data.json and raw.githubusercontent.com
  const dataCandidates = [localJson, rawJson].filter(d => d && typeof d === "object" && d.profile);
  dataCandidates.sort((a, b) => new Date(b._lastUpdated || 0).getTime() - new Date(a._lastUpdated || 0).getTime());

  if (dataCandidates.length > 0) {
    const newestCloud = ensureDataDefaults(dataCandidates[0]);
    const cloudTime = new Date(newestCloud._lastUpdated || 0).getTime();
    const localData = getPortfolioData();
    const localTime = new Date(localData._lastUpdated || 0).getTime();

    if (!localData._lastUpdated || isNaN(localTime) || cloudTime > localTime) {
      if (newestCloud._lastUpdated !== lastAppliedCloudUpdatedAt) {
        lastAppliedCloudUpdatedAt = newestCloud._lastUpdated || null;
        writeLocalCache(newestCloud);
        notifyPortfolioUpdated("cloud");
      }
    }
  }

  const hasToken = Boolean(getGithubToken());
  if (hasToken) {
    setDbConnectionState("connected", `GitHub Live DB Connected (${cfg.owner}/${cfg.repo})`);
  } else {
    setDbConnectionState("needs_token", `GitHub Repo DB Read Ready — Connect GitHub Token to publish edits from Admin`);
  }
  return { ok: true };
}

async function commitFileToGithub(filePath, jsonObj, commitMessage) {
  const token = getGithubToken();
  if (!token) {
    return {
      ok: false,
      needsGithubToken: true,
      error: "GitHub Token not connected. Click 'GitHub Sync Setup' to connect once."
    };
  }

  const cfg = getGithubConfig();
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${filePath}`;
  const headers = {
    "Accept": "application/vnd.github+json",
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json"
  };

  let existingSha = null;
  try {
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch)}&t=${Date.now()}`, {
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${token}`
      },
      cache: "no-store"
    });
    if (getRes.ok) {
      const fileInfo = await getRes.json();
      existingSha = fileInfo.sha || null;
    } else if (getRes.status === 401 || getRes.status === 403) {
      const errBody = await getRes.json().catch(() => ({}));
      return { ok: false, needsGithubToken: true, error: errBody.message || "Invalid or expired GitHub Token" };
    }
  } catch (e) {
    return { ok: false, error: e.message || "Network error contacting GitHub API" };
  }

  const contentB64 = utf8ToBase64(JSON.stringify(jsonObj, null, 2) + "\n");
  const putBody = {
    message: commitMessage,
    content: contentB64,
    branch: cfg.branch
  };
  if (existingSha) putBody.sha = existingSha;

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify(putBody)
  });

  if (!putRes.ok) {
    const errData = await putRes.json().catch(() => ({}));
    return {
      ok: false,
      needsGithubToken: putRes.status === 401 || putRes.status === 403,
      error: errData.message || `GitHub API HTTP ${putRes.status}`
    };
  }

  setDbConnectionState("connected", `GitHub Live DB Connected (${cfg.owner}/${cfg.repo})`);
  return { ok: true };
}

async function fetchCloudData(forceFull = false) {
  if (isSyncRequestActive || isPushingData) return { ok: true };
  if (isFileProtocol()) {
    setDbConnectionState("offline", "Open via GitHub Pages or run server.py (http://localhost:8080)");
    return { ok: false, localOnly: true, error: "Opened via file://. Open via GitHub Pages or http://localhost:8080" };
  }

  isSyncRequestActive = true;
  try {
    const mode = await detectStorageMode();
    if (mode === "github") {
      return await fetchGithubState();
    }

    const sinceParam = (!forceFull && lastAppliedCloudUpdatedAt)
      ? `?since=${encodeURIComponent(lastAppliedCloudUpdatedAt)}`
      : "";
    const response = await fetch(getApiUrl(`/api/portfolio${sinceParam}`), { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const payload = await response.json();
    if (!payload || !payload.ok) throw new Error(payload?.error || "Database read failed");

    setDbConnectionState("connected", "SQLite Database Connected (Synced)");

    if (payload.initialized === false) {
      const initialData = ensureDataDefaults(cloneDefaultData());
      const { contentPayload, resumePdf } = splitPayloadForDb(initialData);
      await fetch(getApiUrl("/api/portfolio"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: contentPayload, resumePdf, seedOnly: true })
      });
      return await fetchCloudData(true);
    }

    if (payload.unchanged) return { ok: true, unchanged: true };

    if (payload.content) {
      const merged = ensureDataDefaults(payload.content);
      if (payload.resumePdf) {
        merged.profile.resumePdf = payload.resumePdf;
      } else if (merged.profile.resumePdf === "__STORED_IN_RESUME_TABLE__") {
        merged.profile.resumePdf = defaultPortfolioData.profile.resumePdf;
      }
      lastAppliedCloudUpdatedAt = payload.updatedAt || merged._lastUpdated || null;
      writeLocalCache(merged);
      notifyPortfolioUpdated("cloud");
    }

    return { ok: true };
  } catch (err) {
    console.warn("Database sync notice:", err);
    setDbConnectionState("offline", "Sync notice: " + (err.message || "Check connection"));
    return { ok: false, error: err.message || "Database connection error" };
  } finally {
    isSyncRequestActive = false;
  }
}

async function pushCloudData(explicitData) {
  if (isFileProtocol()) {
    return { ok: false, localOnly: true, error: "Opened via file://. Open via GitHub Pages or http://localhost:8080" };
  }

  isPushingData = true;
  try {
    const mode = await detectStorageMode();
    const dataToPush = ensureDataDefaults(explicitData || getPortfolioData());
    const nowIso = new Date().toISOString();
    dataToPush._lastUpdated = nowIso;
    lastAppliedCloudUpdatedAt = nowIso;
    writeLocalCache(dataToPush);

    if (mode === "github") {
      return await commitFileToGithub(
        "portfolio-data.json",
        dataToPush,
        "Update portfolio data from Admin Panel"
      );
    }

    const { contentPayload, resumePdf } = splitPayloadForDb(dataToPush);
    const response = await fetch(getApiUrl("/api/portfolio"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: contentPayload, resumePdf })
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      throw new Error(result.error || `HTTP ${response.status}`);
    }

    lastAppliedCloudUpdatedAt = result.updatedAt || nowIso;
    dataToPush._lastUpdated = lastAppliedCloudUpdatedAt;
    writeLocalCache(dataToPush);
    setDbConnectionState("connected", "SQLite Database Connected (Synced)");
    return { ok: true };
  } catch (err) {
    console.error("pushCloudData failed:", err);
    setDbConnectionState("error", err.message || "Database write failed");
    return { ok: false, error: err.message || "Failed to save to database" };
  } finally {
    setTimeout(() => {
      isPushingData = false;
    }, 300);
  }
}

async function savePortfolioData(data) {
  const normalized = ensureDataDefaults(data);
  normalized._lastUpdated = new Date().toISOString();
  writeLocalCache(normalized);
  notifyPortfolioUpdated("local");
  return await pushCloudData(normalized);
}

async function resetPortfolioData() {
  const fresh = ensureDataDefaults(cloneDefaultData());
  fresh._lastUpdated = new Date().toISOString();
  writeLocalCache(fresh);
  notifyPortfolioUpdated("local");
  const syncRes = await pushCloudData(fresh);
  return { data: fresh, sync: syncRes };
}

function downloadPortfolioJsonBackup() {
  const data = ensureDataDefaults(getPortfolioData());
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "portfolio-data.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

/* ==========================================================================
   DATABASE ADMIN AUTH HELPERS (GITHUB REPO AUTH + SQLITE AUTH)
   ========================================================================== */
async function hashPassword(plainText) {
  const value = String(plainText || "").trim();
  if (typeof crypto !== "undefined" && crypto.subtle && typeof TextEncoder !== "undefined") {
    const bytes = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map(b => b.toString(16).padStart(2, "0"))
      .join("");
  }
  return value;
}

async function verifyAdminPassword(enteredPassword) {
  const cleanPass = String(enteredPassword || "").trim();
  if (!cleanPass) return false;

  const mode = await detectStorageMode();
  if (mode === "sqlite") {
    try {
      const response = await fetch(getApiUrl("/api/auth/verify"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: cleanPass })
      });
      if (response.ok) {
        const res = await response.json();
        return Boolean(res.valid);
      }
    } catch (e) {
      console.warn("SQLite auth verify fallback:", e);
    }
  }

  if (mode === "github") {
    await fetchGithubState();
  }

  const enteredHash = await hashPassword(cleanPass);
  if (latestGithubAuthHash) {
    return enteredHash === latestGithubAuthHash;
  }

  try {
    const cachedHash = localStorage.getItem(STORAGE_KEY_AUTH_HASH);
    if (cachedHash) return enteredHash === cachedHash;
  } catch (e) {}

  return cleanPass === DEFAULT_ADMIN_PASSWORD_PLAIN;
}

async function changeAdminPassword(currentPassword, newPassword) {
  const curr = String(currentPassword || "").trim();
  const next = String(newPassword || "").trim();
  if (!next) return { ok: false, error: "Password cannot be empty." };

  const mode = await detectStorageMode();
  if (mode === "file") {
    return { ok: false, localOnly: true, error: "Open via GitHub Pages or http://localhost:8080" };
  }

  if (mode === "sqlite") {
    try {
      const response = await fetch(getApiUrl("/api/auth/change-password"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: curr, newPassword: next })
      });
      const res = await response.json().catch(() => ({}));
      if (!response.ok || !res.ok) {
        return { ok: false, error: res.error || "Failed to update password" };
      }
      try {
        localStorage.setItem(STORAGE_KEY_AUTH_HASH, await hashPassword(next));
      } catch (e) {}
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message || "Database server unreachable" };
    }
  }

  // GitHub mode
  const currValid = await verifyAdminPassword(curr);
  if (!currValid) {
    return { ok: false, error: "Current password is incorrect!" };
  }

  const newHash = await hashPassword(next);
  const nowIso = new Date().toISOString();
  const commitRes = await commitFileToGithub(
    "portfolio-auth.json",
    { passwordHash: newHash, updatedAt: nowIso },
    "Update admin password hash"
  );

  if (commitRes.ok) {
    latestGithubAuthHash = newHash;
    latestGithubAuthUpdatedAt = nowIso;
    try {
      localStorage.setItem(STORAGE_KEY_AUTH_HASH, newHash);
      localStorage.setItem(STORAGE_KEY_AUTH_UPDATED, nowIso);
    } catch (e) {}
  }
  return commitRes;
}

async function setAdminPassword(newPassword) {
  const next = String(newPassword || "").trim();
  if (!next) return { ok: false, error: "Password cannot be empty." };

  const mode = await detectStorageMode();
  if (mode === "file") {
    return { ok: false, localOnly: true, error: "Open via GitHub Pages or http://localhost:8080" };
  }

  if (mode === "sqlite") {
    try {
      const response = await fetch(getApiUrl("/api/auth/reset-password"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword: next })
      });
      const res = await response.json().catch(() => ({}));
      if (!response.ok || !res.ok) {
        return { ok: false, error: res.error || "Failed to reset password" };
      }
      try {
        localStorage.setItem(STORAGE_KEY_AUTH_HASH, await hashPassword(next));
      } catch (e) {}
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message || "Database server unreachable" };
    }
  }

  const newHash = await hashPassword(next);
  const nowIso = new Date().toISOString();
  const commitRes = await commitFileToGithub(
    "portfolio-auth.json",
    { passwordHash: newHash, updatedAt: nowIso },
    "Reset admin password hash via OTP"
  );

  if (commitRes.ok) {
    latestGithubAuthHash = newHash;
    latestGithubAuthUpdatedAt = nowIso;
    try {
      localStorage.setItem(STORAGE_KEY_AUTH_HASH, newHash);
      localStorage.setItem(STORAGE_KEY_AUTH_UPDATED, nowIso);
    } catch (e) {}
  }
  return commitRes;
}

async function testDatabaseConnection() {
  if (isFileProtocol()) {
    return { ok: false, error: "Open via GitHub Pages or http://localhost:8080" };
  }

  const mode = await detectStorageMode();
  if (mode === "sqlite") {
    try {
      const response = await fetch(getApiUrl("/api/health"), { cache: "no-store" });
      const data = await response.json();
      if (response.ok && data.ok) {
        setDbConnectionState("connected", "SQLite Database Connected (Synced)");
        return { ok: true, data };
      }
      return { ok: false, error: data.error || "Database health check failed" };
    } catch (err) {
      return { ok: false, error: err.message || "Cannot reach SQLite backend server" };
    }
  }

  // GitHub mode test
  const cfg = getGithubConfig();
  const token = getGithubToken();
  if (!token) {
    return { ok: false, error: "Repo read works! Paste your GitHub Token to enable saving edits from Admin." };
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}`, {
      headers: {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${token}`
      },
      cache: "no-store"
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      return { ok: false, error: body.message || `GitHub API HTTP ${res.status}` };
    }
    const repoInfo = await res.json();
    if (repoInfo.permissions && repoInfo.permissions.push === false) {
      return { ok: false, error: "Token lacks write (push) access to this repository." };
    }
    setDbConnectionState("connected", `GitHub Live DB Connected (${cfg.owner}/${cfg.repo})`);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err.message || "Network error testing GitHub connection" };
  }
}

function startRealtimeSync() {
  if (typeof window === "undefined") return;
  fetchCloudData(true);

  if (syncTimerId) clearInterval(syncTimerId);
  syncTimerId = setInterval(() => {
    fetchCloudData(false);
  }, 15000);

  window.addEventListener("focus", () => fetchCloudData(false));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      fetchCloudData(false);
    }
  });
}

if (typeof window !== "undefined") {
  startRealtimeSync();
}
