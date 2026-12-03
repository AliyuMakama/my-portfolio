/* =========================================================
   PERSONALIZATION CONFIG — EDIT HERE TO CUSTOMIZE YOUR SITE
   ========================================================= */

// 1. Live Terminal Card Content
const TERMINAL_PROFILE = [
  "const developer = {",
  '  name: "Alex Rivera",',
  '  role: "Frontend Engineer & Automation Builder",',
  '  location: "Remote / Worldwide",',
  '  stack: ["HTML/CSS", "JavaScript", "Python", "Workers"],',
  '  focus: ["Clean UI", "Workflow Automation", "Web Apps"],',
  '  openToWork: true',
  "};",
  "",
  "// Ready to ship fast, maintainable software."
].join("\n");

// 2. Contact Form Endpoint (Optional)
// Paste a Formspree URL (e.g. "https://formspree.io/f/xxxxxxx")
// or your own Cloudflare Worker route (e.g. "/api/contact").
// Leave as "" to run in interactive demo mode with full validation.
const CONTACT_ENDPOINT = "";

// 3. Featured Projects (6 Original Projects across 3 Categories)
const PROJECTS = [
  {
    id: "ledger-flow",
    title: "LedgerFlow Registry Suite",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary: "Role-based digital registry and fee calculator built to replace paper-heavy tracking workflows.",
    challenge: "Teams struggled with duplicate manual records, slow search across physical registers, and inconsistent fee calculations.",
    solution: "Engineered a structured browser dashboard with instant search, schema validation, role permissions, and clean CSV/Excel export.",
    features: [
      "Zero-duplication record validation with instant filtering",
      "Automated multi-tier fee calculation engine",
      "Audit trail log for edits and recoverable entries"
    ],
    tags: ["JavaScript", "CSS Grid", "REST API", "CSV Export"],
    demoUrl: "https://example.com/ledgerflow",
    repoUrl: "https://github.com/yourusername/ledgerflow",
    accentA: "#06B6D4",
    accentB: "#0EA5E9",
    pattern: "grid"
  },
  {
    id: "sheet-pulse",
    title: "SheetPulse Auto-Cleaner",
    category: "automation",
    categoryLabel: "Automation",
    summary: "Python-powered spreadsheet sanitizer that standardizes dates, strips duplicates, and flags missing rows.",
    challenge: "Weekly operational exports arrived with mixed date formats, blank IDs, and inconsistent casing across dozens of tabs.",
    solution: "Built a deterministic validation pipeline that normalizes DD/MM/YYYY dates, reconciles IDs, and produces an error report in seconds.",
    features: [
      "Batch cleans multiple workbooks in a single run",
      "Generates summary diff logs for manual QA sign-off",
      "Enforces strict column headers and descending date sorting"
    ],
    tags: ["Python", "Automation", "Data QA", "Excel"],
    demoUrl: "https://example.com/sheetpulse",
    repoUrl: "https://github.com/yourusername/sheetpulse",
    accentA: "#10B981",
    accentB: "#06B6D4",
    pattern: "nodes"
  },
  {
    id: "sim-academy",
    title: "WorkflowSim Interactive Portal",
    category: "web-apps",
    categoryLabel: "Web Apps",
    summary: "Step-by-step procedural simulator and objective quiz portal for onboarding technical trainees.",
    challenge: "New interns found static manuals hard to retain before touching live administrative tools.",
    solution: "Created a guided multi-stage simulation with instant feedback, progress persistence, and timed assessment checkpoints.",
    features: [
      "Interactive multi-stage procedural checklist engine",
      "Automated objective quiz scoring and review cards",
      "Local progress tracking with printable completion summary"
    ],
    tags: ["HTML5", "JavaScript", "LocalStorage", "UI/UX"],
    demoUrl: "https://example.com/workflowsim",
    repoUrl: "https://github.com/yourusername/workflowsim",
    accentA: "#06B6D4",
    accentB: "#10B981",
    pattern: "bars"
  },
  {
    id: "edge-notifier",
    title: "EdgeForm Worker Relay",
    category: "automation",
    categoryLabel: "Automation",
    summary: "Serverless Cloudflare Worker endpoint that validates form submissions, blocks spam, and routes alerts.",
    challenge: "Static sites need reliable contact handling without paying for backend servers or exposing API keys.",
    solution: "Deployed a lightweight edge script featuring honeypot checks, rate limiting, and webhook delivery to email or Telegram.",
    features: [
      "Sub-50ms edge validation with zero cold starts",
      "Built-in CORS protection and basic rate throttling",
      "Instant JSON status responses for static frontends"
    ],
    tags: ["Cloudflare Workers", "JavaScript", "Webhooks", "Security"],
    demoUrl: "https://example.com/edgeform",
    repoUrl: "https://github.com/yourusername/edgeform",
    accentA: "#14B8A6",
    accentB: "#0284C7",
    pattern: "waves"
  },
  {
    id: "aurora-kit",
    title: "Aurora Glass UI Kit",
    category: "ui-design",
    categoryLabel: "UI/Design",
    summary: "Accessible dark-and-light component library crafted with pure CSS custom properties and zero build steps.",
    challenge: "Small web tools often pull heavy UI frameworks just for cards, modals, tables, and responsive navbars.",
    solution: "Designed a drop-in CSS token system delivering crisp contrast ratios, keyboard focus rings, and fluid bento grids.",
    features: [
      "WCAG AA contrast across dark and light tokens",
      "Zero external CSS frameworks or preprocessors required",
      "Copy-ready modals, tabs, toasts, and timeline blocks"
    ],
    tags: ["CSS3", "Design System", "Accessibility", "Figma"],
    demoUrl: "https://example.com/aurorakit",
    repoUrl: "https://github.com/yourusername/aurorakit",
    accentA: "#06B6D4",
    accentB: "#34D399",
    pattern: "grid"
  },
  {
    id: "brand-forge",
    title: "BrandForge Identity System",
    category: "ui-design",
    categoryLabel: "UI/Design",
    summary: "Modular visual identity, emblem toolkit, and responsive landing page for a community tech collective.",
    challenge: "The organization needed cohesive digital branding across event flyers, web portals, and student onboarding forms.",
    solution: "Delivered a crisp vector emblem system, color guidelines, and a fast static showcase site ready for edge deployment.",
    features: [
      "Scalable vector logos and typographic hierarchy",
      "Mobile-first cohort registration interface",
      "99+ Lighthouse performance and accessibility scores"
    ],
    tags: ["SVG", "Brand Design", "Responsive UI", "HTML/CSS"],
    demoUrl: "https://example.com/brandforge",
    repoUrl: "https://github.com/yourusername/brandforge",
    accentA: "#10B981",
    accentB: "#38BDF8",
    pattern: "nodes"
  }
];

/* =========================================================
   UTILITIES & SVG BANNER GENERATOR
   ========================================================= */

function createProjectBannerSVG(project) {
  const { accentA, accentB, pattern, id } = project;
  const gradId = `grad-${id}`;

  let artwork = "";
  if (pattern === "grid") {
    artwork = `
      <rect x="34" y="28" width="130" height="84" rx="12" fill="rgba(15,23,42,0.75)" stroke="${accentA}" stroke-opacity="0.55" />
      <rect x="48" y="44" width="60" height="8" rx="4" fill="${accentA}" />
      <rect x="48" y="60" width="96" height="6" rx="3" fill="rgba(241,245,249,0.28)" />
      <rect x="48" y="74" width="76" height="6" rx="3" fill="rgba(241,245,249,0.2)" />
      <rect x="180" y="28" width="106" height="38" rx="10" fill="rgba(15,23,42,0.75)" stroke="${accentB}" stroke-opacity="0.55" />
      <rect x="180" y="74" width="106" height="38" rx="10" fill="rgba(15,23,42,0.75)" stroke="${accentA}" stroke-opacity="0.4" />
      <circle cx="202" cy="47" r="7" fill="${accentB}" />
      <rect x="218" y="43" width="52" height="7" rx="3.5" fill="rgba(241,245,249,0.35)" />
      <rect x="196" y="89" width="74" height="8" rx="4" fill="${accentA}" fill-opacity="0.7" />
    `;
  } else if (pattern === "nodes") {
    artwork = `
      <line x1="72" y1="70" x2="160" y2="45" stroke="${accentA}" stroke-width="2" stroke-opacity="0.7" />
      <line x1="160" y1="45" x2="248" y2="70" stroke="${accentB}" stroke-width="2" stroke-opacity="0.7" />
      <line x1="72" y1="70" x2="160" y2="105" stroke="${accentB}" stroke-width="2" stroke-opacity="0.5" />
      <line x1="160" y1="105" x2="248" y2="70" stroke="${accentA}" stroke-width="2" stroke-opacity="0.6" />
      <circle cx="72" cy="70" r="14" fill="#0B0F17" stroke="${accentA}" stroke-width="3" />
      <circle cx="160" cy="45" r="16" fill="#0B0F17" stroke="${accentB}" stroke-width="3" />
      <circle cx="160" cy="105" r="12" fill="#0B0F17" stroke="${accentA}" stroke-width="2.5" />
      <circle cx="248" cy="70" r="14" fill="#0B0F17" stroke="${accentB}" stroke-width="3" />
    `;
  } else if (pattern === "bars") {
    artwork = `
      <rect x="46" y="24" width="228" height="96" rx="12" fill="rgba(15,23,42,0.78)" stroke="${accentA}" stroke-opacity="0.45" />
      <rect x="70" y="76" width="24" height="30" rx="5" fill="${accentA}" fill-opacity="0.45" />
      <rect x="108" y="58" width="24" height="48" rx="5" fill="${accentA}" fill-opacity="0.7" />
      <rect x="146" y="42" width="24" height="64" rx="5" fill="url(#${gradId})" />
      <rect x="184" y="64" width="24" height="42" rx="5" fill="${accentB}" fill-opacity="0.7" />
      <rect x="222" y="36" width="24" height="70" rx="5" fill="${accentB}" />
    `;
  } else {
    artwork = `
      <path d="M0 95 Q 80 40, 160 85 T 320 65 L 320 140 L 0 140 Z" fill="url(#${gradId})" fill-opacity="0.22" />
      <path d="M0 102 Q 80 47, 160 92 T 320 72" fill="none" stroke="url(#${gradId})" stroke-width="3" />
      <circle cx="160" cy="90" r="7" fill="${accentA}" />
      <circle cx="240" cy="76" r="6" fill="${accentB}" />
    `;
  }

  return `
    <svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accentA}" />
          <stop offset="100%" stop-color="${accentB}" />
        </linearGradient>
      </defs>
      <rect width="320" height="140" fill="#0B111D" />
      <circle cx="50" cy="20" r="95" fill="${accentA}" fill-opacity="0.14" />
      <circle cx="285" cy="120" r="95" fill="${accentB}" fill-opacity="0.14" />
      ${artwork}
    </svg>
  `;
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   THEME TOGGLE (PERSISTED IN LOCALSTORAGE)
   ========================================================= */

function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  const systemLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = saved || (systemLight ? "light" : "dark");
  document.documentElement.setAttribute("data-theme", initialTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
  });
}

/* =========================================================
   MOBILE NAVIGATION DRAWER
   ========================================================= */

function initMobileDrawer() {
  const menuToggle = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const backdrop = document.getElementById("drawer-backdrop");
  const links = document.querySelectorAll(".drawer-link");

  if (!menuToggle || !drawer || !backdrop) return;

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuToggle.addEventListener("click", () => setDrawer(true));
  drawerClose?.addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  links.forEach((link) => link.addEventListener("click", () => setDrawer(false)));

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setDrawer(false);
    }
  });
}

/* =========================================================
   INTERACTIVE HERO TERMINAL (TYPING + HOVER TILT)
   ========================================================= */

function initHeroTerminal() {
  const output = document.getElementById("terminal-output");
  const card = document.getElementById("terminal-card");

  if (output) {
    if (prefersReducedMotion) {
      output.textContent = TERMINAL_PROFILE;
    } else {
      let index = 0;
      const typeStep = () => {
        if (index <= TERMINAL_PROFILE.length) {
          output.textContent = TERMINAL_PROFILE.slice(0, index);
          index += 2;
          setTimeout(typeStep, 22);
        }
      };
      typeStep();
    }
  }

  if (card && !prefersReducedMotion) {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  }
}

/* =========================================================
   PROJECTS FILTERING & ACCESSIBLE MODAL
   ========================================================= */

let lastFocusedElement = null;

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const items = filter === "all"
    ? PROJECTS
    : PROJECTS.filter((project) => project.category === filter);

  grid.innerHTML = items
    .map(
      (project) => `
      <article class="glass-card project-card" tabindex="0" data-project-id="${project.id}" aria-label="View details for ${project.title}">
        <div class="project-banner" aria-hidden="true">
          ${createProjectBannerSVG(project)}
        </div>
        <div class="project-content">
          <span class="project-cat">${project.categoryLabel}</span>
          <h3>${project.title}</h3>
          <p class="project-summary">${project.summary}</p>
          <div class="project-badges">
            ${project.tags.map((tag) => `<span class="mini-badge">${tag}</span>`).join("")}
          </div>
          <div class="project-footer">
            <div class="project-links">
              <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-modal="true">Live Demo ↗</a>
              <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-modal="true">Source</a>
            </div>
            <span class="details-hint">Details +</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function initProjects() {
  const grid = document.getElementById("projects-grid");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  if (!grid || !modal) return;

  renderProjects("all");

  // Category Tabs
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  function openModal(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;

    document.getElementById("modal-banner").innerHTML = createProjectBannerSVG(project);
    document.getElementById("modal-category").textContent = project.categoryLabel;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-challenge").textContent = project.challenge;
    document.getElementById("modal-solution").textContent = project.solution;
    document.getElementById("modal-features").innerHTML = project.features
      .map((item) => `<li>${item}</li>`)
      .join("");
    document.getElementById("modal-tags").innerHTML = project.tags
      .map((tag) => `<span class="tech-pill">${tag}</span>`)
      .join("");

    const demoLink = document.getElementById("modal-demo");
    const repoLink = document.getElementById("modal-repo");
    demoLink.href = project.demoUrl;
    repoLink.href = project.repoUrl;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
  }

  grid.addEventListener("click", (event) => {
    if (event.target.closest("[data-stop-modal]")) return;
    const card = event.target.closest(".project-card");
    if (card) openModal(card.dataset.projectId);
  });

  grid.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".project-card");
    if (card && !event.target.closest("a")) {
      event.preventDefault();
      openModal(card.dataset.projectId);
    }
  });

  modalClose?.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target.dataset.closeModal === "true") closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* =========================================================
   TOAST, COPY EMAIL & CONTACT FORM VALIDATION
   ========================================================= */

let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toast-text");
  if (!toast || !text) return;

  text.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

function initContact() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailDisplay = document.getElementById("email-display");
  const form = document.getElementById("contact-form");

  copyBtn?.addEventListener("click", async () => {
    const email = emailDisplay?.textContent?.trim() || "";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(`Email: ${email}`);
    }
  });

  if (!form) return;

  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");

  const validators = {
    name: (val) => (val.trim().length >= 2 ? "" : "Please enter your name (at least 2 characters)."),
    email: (val) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? "" : "Please enter a valid email address."),
    subject: (val) => (val.trim().length >= 3 ? "" : "Please add a brief subject."),
    message: (val) => (val.trim().length >= 10 ? "" : "Message must be at least 10 characters.")
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusEl.textContent = "";

    const formData = new FormData(form);
    let hasError = false;

    Object.entries(validators).forEach(([field, validate]) => {
      const value = String(formData.get(field) || "");
      const error = validate(value);
      const errorEl = document.getElementById(`error-${field}`);
      if (errorEl) errorEl.textContent = error;
      if (error) hasError = true;
    });

    if (hasError) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      if (CONTACT_ENDPOINT) {
        const response = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(Object.fromEntries(formData.entries()))
        });
        if (!response.ok) throw new Error("Request failed");
        statusEl.textContent = "Message sent! I will reply soon.";
      } else {
        // Demo fallback until CONTACT_ENDPOINT is wired
        await new Promise((resolve) => setTimeout(resolve, 450));
        statusEl.textContent = "Message validated! Connect Formspree or a Cloudflare Worker endpoint in script.js to deliver emails live.";
      }
      form.reset();
      showToast("Message ready");
    } catch {
      statusEl.textContent = "Could not send right now. Please copy the direct email instead.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}

/* =========================================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ========================================================= */

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* =========================================================
   INIT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initTheme();
  initMobileDrawer();
  initHeroTerminal();
  initProjects();
  initContact();
  initScrollReveal();
});
