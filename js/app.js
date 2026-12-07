/**
 * app.js
 * Shared application logic: navigation, theme toggle, data fetching helpers,
 * material preview dialog, and page-specific renderers.
 * Pure vanilla JS — no build step, no frameworks.
 */

/* ===================== Theme ===================== */
(function initTheme() {
  const saved = localStorage.getItem("fcms-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
})();

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("fcms-theme", next);
}

/* ===================== Navbar (shared across pages) ===================== */
function renderNavbar(activePage) {
  const cfg = SITE_CONFIG;
  const mount = document.getElementById("navbar-mount");
  if (!mount) return;

  const links = [
    { href: "index.html", label: "Home", id: "home" },
    { href: "subjects.html", label: "Subjects", id: "subjects" },
    { href: "archive.html", label: "Academic Archive", id: "archive" },
    { href: "profile.html", label: "Faculty Profile", id: "profile" },
    { href: `mailto:${cfg.faculty.email}`, label: "Contact", id: "contact" }
  ];

  mount.innerHTML = `
    <nav class="navbar">
      <div class="container">
        <a class="nav-brand" href="index.html">
          <img src="${cfg.college.logo}" alt="${cfg.college.shortName} logo" onerror="this.style.display='none'">
          <span>${cfg.college.shortName}</span>
        </a>
        <button class="hamburger" id="hamburger-btn" aria-label="Toggle navigation">&#9776;</button>
        <ul class="nav-links" id="nav-links">
          ${links.map(l => `<li><a href="${l.href}" class="${activePage === l.id ? "active" : ""}">${l.label}</a></li>`).join("")}
          <li><button class="theme-toggle" onclick="toggleTheme()" title="Toggle dark mode">&#9789;</button></li>
        </ul>
      </div>
    </nav>
  `;

  document.getElementById("hamburger-btn").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });
}

function renderFooter() {
  const cfg = SITE_CONFIG;
  const mount = document.getElementById("footer-mount");
  if (!mount) return;
  mount.innerHTML = `
    <footer>
      <div class="container">
        <div>&copy; ${new Date().getFullYear()} ${cfg.faculty.name} &middot; ${cfg.college.name}</div>
        <div><a href="${cfg.college.website}" target="_blank" rel="noopener">Visit official college website &rarr;</a></div>
      </div>
    </footer>
  `;
}

/* ===================== Data fetching helpers ===================== */
async function fetchJSON(path) {
  const res = await fetch(path, { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to load ${path} (${res.status})`);
  return res.json();
}

async function loadAcademicIndex() {
  return fetchJSON("materials/academic-index.json");
}

async function loadSubjectBundle(subjectEntry) {
  const [meta, materials] = await Promise.all([
    fetchJSON(subjectEntry.path + "subject.json"),
    fetchJSON(subjectEntry.path + "materials.json").catch(() => ({ materials: [] }))
  ]);
  return { entry: subjectEntry, meta, materials: materials.materials || [] };
}

/* ===================== Path safety ===================== */
// Prevent path traversal / absolute-URL injection when resolving material files.
function safeResolvePath(basePath, relativeFile) {
  if (!relativeFile || relativeFile.includes("..") || /^([a-z]+:)?\/\//i.test(relativeFile)) {
    throw new Error("Invalid material path");
  }
  return basePath + relativeFile;
}

/* ===================== File type helpers ===================== */
const FILE_ICONS = {
  pdf: "📕", doc: "📄", docx: "📄", ppt: "📊", pptx: "📊",
  txt: "📃", md: "📝", jpg: "🖼️", jpeg: "🖼️", png: "🖼️", webp: "🖼️",
  py: "🐍", c: "💻", cpp: "💻", java: "☕", js: "💻", sql: "🗄️",
  csv: "📈", xls: "📈", xlsx: "📈", zip: "🗜️"
};
const PREVIEWABLE_TEXT = ["txt", "md", "py", "c", "cpp", "java", "js", "sql", "csv"];
const PREVIEWABLE_IMAGE = ["jpg", "jpeg", "png", "webp"];

function getExt(filename) {
  return (filename.split(".").pop() || "").toLowerCase();
}
function iconFor(filename) {
  return FILE_ICONS[getExt(filename)] || "📁";
}
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ===================== Preview dialog ===================== */
function ensureDialog() {
  if (document.getElementById("preview-dialog")) return;
  const el = document.createElement("div");
  el.id = "preview-dialog";
  el.className = "dialog-backdrop";
  el.innerHTML = `
    <div class="dialog">
      <div class="dialog-header">
        <strong id="preview-title">Preview</strong>
        <button onclick="closePreview()" aria-label="Close">&times;</button>
      </div>
      <div class="dialog-body" id="preview-body">Loading…</div>
    </div>
  `;
  document.body.appendChild(el);
  el.addEventListener("click", (e) => { if (e.target === el) closePreview(); });
}

function closePreview() {
  const el = document.getElementById("preview-dialog");
  if (el) el.classList.remove("open");
}

async function openPreview(title, fullPath) {
  ensureDialog();
  const el = document.getElementById("preview-dialog");
  const body = document.getElementById("preview-body");
  document.getElementById("preview-title").textContent = title;
  body.innerHTML = "Loading…";
  el.classList.add("open");

  const ext = getExt(fullPath);
  try {
    if (PREVIEWABLE_IMAGE.includes(ext)) {
      body.innerHTML = `<img src="${fullPath}" alt="${escapeHtml(title)}">`;
    } else if (ext === "pdf") {
      body.innerHTML = `<iframe src="${fullPath}" style="width:100%;height:65vh;border:none;"></iframe>`;
    } else if (PREVIEWABLE_TEXT.includes(ext)) {
      const res = await fetch(fullPath);
      if (!res.ok) throw new Error("not found");
      const text = await res.text();
      body.innerHTML = `<pre>${escapeHtml(text)}</pre>`;
    } else {
      body.innerHTML = `
        <div class="state-box">
          <span class="icon">${iconFor(fullPath)}</span>
          Preview isn't available for this file type.<br>
          <a class="btn" style="margin-top:14px;" href="${fullPath}" download>Download instead</a>
        </div>`;
    }
  } catch (e) {
    body.innerHTML = `
      <div class="state-box">
        <span class="icon">⚠️</span>
        This resource could not be loaded. It may not have been added to the project folder yet.
      </div>`;
  }
}

/* ===================== Material item renderer ===================== */
function renderMaterialItem(material, basePath) {
  let fullPath;
  try {
    fullPath = safeResolvePath(basePath, material.file);
  } catch {
    return "";
  }
  const safeTitle = escapeHtml(material.title);
  const safeDesc = material.description ? escapeHtml(material.description) : "";
  const ext = getExt(material.file).toUpperCase();

  return `
    <div class="material-item">
      <div class="material-icon">${iconFor(material.file)}</div>
      <div class="material-info">
        <div class="title">${safeTitle} <span class="text-muted" style="font-weight:400;font-size:0.78rem;">.${ext}</span></div>
        ${safeDesc ? `<div class="desc">${safeDesc}</div>` : ""}
      </div>
      <div class="material-actions">
        <button onclick="openPreview('${safeTitle.replace(/'/g, "\\'")}', '${fullPath}')">Preview</button>
        <a class="btn" style="padding:6px 12px;font-size:0.82rem;" href="${fullPath}" download>Download</a>
      </div>
    </div>
  `;
}

/* ===================== Boot ===================== */
document.addEventListener("DOMContentLoaded", () => {
  document.title = SITE_CONFIG.websiteTitle;
});
