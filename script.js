/* =========================================================
   Portfolio behavior and personalization
   ========================================================= */
const TERMINAL_PROFILE = [
  "const developer = {",
  '  name: "Aliyu Makama",',
  '  role: "Frontend Engineer & Automation Builder",',
  '  location: "Remote / Worldwide",',
  '  stack: ["HTML/CSS", "JavaScript", "Python", "Workers"],',
  '  focus: ["Clean UI", "Workflow Automation", "Web Apps"],',
  '  openToWork: true',
  "};",
  "",
  "// Ready to ship fast, maintainable software."
].join("\n");

// Add your verified Formspree or API endpoint to enable real email delivery.
const CONTACT_ENDPOINT = "";
const PROJECTS = [
  { id:"ledger-flow", title:"LedgerFlow Registry Suite", category:"web-apps", categoryLabel:"Web Apps", summary:"Role-based digital registry and fee calculator built to replace paper-heavy tracking workflows.", challenge:"Teams struggled with duplicate manual records, slow search across physical registers, and inconsistent fee calculations.", solution:"Engineered a structured browser dashboard with instant search, schema validation, role permissions, and clean CSV/Excel export.", features:["Zero-duplication record validation with instant filtering","Automated multi-tier fee calculation engine","Audit trail log for edits and recoverable entries"], tags:["JavaScript","CSS Grid","REST API","CSV Export"], demoUrl:"https://example.com/ledgerflow", repoUrl:"https://github.com/yourusername/ledgerflow", accentA:"#818cf8", accentB:"#38bdf8", pattern:"grid" },
  { id:"sheet-pulse", title:"SheetPulse Auto-Cleaner", category:"automation", categoryLabel:"Automation", summary:"Python-powered spreadsheet sanitizer that standardizes dates, strips duplicates, and flags missing rows.", challenge:"Weekly operational exports arrived with mixed date formats, blank IDs, and inconsistent casing across dozens of tabs.", solution:"Built a deterministic validation pipeline that normalizes dates, reconciles IDs, and produces an error report.", features:["Batch cleans multiple workbooks in a single run","Generates summary diff logs for QA","Enforces strict column headers and date sorting"], tags:["Python","Automation","Data QA","Excel"], demoUrl:"https://example.com/sheetpulse", repoUrl:"https://github.com/yourusername/sheetpulse", accentA:"#2dd4bf", accentB:"#38bdf8", pattern:"nodes" },
  { id:"sim-academy", title:"WorkflowSim Interactive Portal", category:"web-apps", categoryLabel:"Web Apps", summary:"Step-by-step procedural simulator and objective quiz portal for onboarding technical trainees.", challenge:"New interns found static manuals hard to retain before using live administrative tools.", solution:"Created a guided multi-stage simulation with instant feedback, progress persistence, and assessment checkpoints.", features:["Interactive multi-stage procedural checklist","Automated quiz scoring and review cards","Local progress tracking with printable summary"], tags:["HTML5","JavaScript","LocalStorage","UI/UX"], demoUrl:"https://example.com/workflowsim", repoUrl:"https://github.com/yourusername/workflowsim", accentA:"#818cf8", accentB:"#2dd4bf", pattern:"bars" },
  { id:"edge-notifier", title:"EdgeForm Worker Relay", category:"automation", categoryLabel:"Automation", summary:"Serverless Cloudflare Worker endpoint that validates form submissions and routes alerts.", challenge:"Static sites need reliable contact handling without server infrastructure or exposed API keys.", solution:"A lightweight edge script with validation, spam checks, and webhook delivery.", features:["Fast edge validation","CORS and basic rate-throttling controls","JSON status responses for static frontends"], tags:["Cloudflare Workers","JavaScript","Webhooks","Security"], demoUrl:"https://example.com/edgeform", repoUrl:"https://github.com/yourusername/edgeform", accentA:"#2dd4bf", accentB:"#38bdf8", pattern:"waves" },
  { id:"aurora-kit", title:"Aurora Glass UI Kit", category:"ui-design", categoryLabel:"UI/Design", summary:"Accessible dark-and-light component library crafted with CSS custom properties and zero build steps.", challenge:"Small tools often pull heavy UI frameworks for basic components.", solution:"A drop-in CSS token system with keyboard focus rings and responsive layouts.", features:["Accessible contrast tokens","No external CSS framework","Reusable modals, tabs, toasts, and timeline blocks"], tags:["CSS3","Design System","Accessibility","Figma"], demoUrl:"https://example.com/aurorakit", repoUrl:"https://github.com/yourusername/aurorakit", accentA:"#818cf8", accentB:"#5eead4", pattern:"grid" },
  { id:"brand-forge", title:"BrandForge Identity System", category:"ui-design", categoryLabel:"UI/Design", summary:"Modular visual identity, emblem toolkit, and responsive landing page for a community tech collective.", challenge:"The organization needed cohesive digital branding across event flyers, web portals, and onboarding forms.", solution:"Delivered a vector emblem system, color guidelines, and a static showcase site.", features:["Scalable vector logos and typography","Mobile-first registration interface","Responsive showcase website"], tags:["SVG","Brand Design","Responsive UI","HTML/CSS"], demoUrl:"https://example.com/brandforge", repoUrl:"https://github.com/yourusername/brandforge", accentA:"#2dd4bf", accentB:"#38bdf8", pattern:"nodes" }
];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, scope=document) => scope.querySelector(selector);
const $$ = (selector, scope=document) => [...scope.querySelectorAll(selector)];

function createProjectBannerSVG(project) {
  const { accentA, accentB, pattern, id } = project;
  const gid = `gradient-${id}`;
  let art = "";
  if (pattern === "grid") art = `<rect x="34" y="28" width="130" height="84" rx="12" fill="#111a2e" stroke="${accentA}"/><rect x="48" y="44" width="60" height="8" rx="4" fill="${accentA}"/><rect x="48" y="62" width="96" height="6" rx="3" fill="#64748b"/><rect x="180" y="28" width="106" height="38" rx="10" fill="#111a2e" stroke="${accentB}"/><rect x="180" y="74" width="106" height="38" rx="10" fill="#111a2e" stroke="${accentA}"/><circle cx="202" cy="47" r="7" fill="${accentB}"/>`;
  else if (pattern === "nodes") art = `<path d="M72 70 160 45 248 70 160 105Z" fill="none" stroke="${accentA}" stroke-width="3"/><circle cx="72" cy="70" r="14" fill="#0b1020" stroke="${accentA}" stroke-width="3"/><circle cx="160" cy="45" r="16" fill="#0b1020" stroke="${accentB}" stroke-width="3"/><circle cx="160" cy="105" r="12" fill="#0b1020" stroke="${accentA}" stroke-width="3"/><circle cx="248" cy="70" r="14" fill="#0b1020" stroke="${accentB}" stroke-width="3"/>`;
  else if (pattern === "bars") art = `<rect x="46" y="24" width="228" height="96" rx="12" fill="#111a2e" stroke="${accentA}"/><rect x="70" y="76" width="24" height="30" rx="5" fill="${accentA}"/><rect x="108" y="58" width="24" height="48" rx="5" fill="${accentB}"/><rect x="146" y="42" width="24" height="64" rx="5" fill="url(#${gid})"/><rect x="184" y="64" width="24" height="42" rx="5" fill="${accentA}"/><rect x="222" y="36" width="24" height="70" rx="5" fill="${accentB}"/>`;
  else art = `<path d="M0 95Q80 40 160 85T320 65V140H0Z" fill="url(#${gid})" fill-opacity=".25"/><path d="M0 102Q80 47 160 92T320 72" fill="none" stroke="url(#${gid})" stroke-width="3"/>`;
  return `<svg viewBox="0 0 320 140" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${accentA}"/><stop offset="1" stop-color="${accentB}"/></linearGradient></defs><rect width="320" height="140" fill="#0b1020"/>${art}</svg>`;
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = $("#theme-toggle");
  button?.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  $("meta[name='theme-color']")?.setAttribute("content", theme === "dark" ? "#0b1020" : "#f4f6fb");
}
function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem("portfolio-theme"); } catch {}
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  setTheme(saved || (prefersLight ? "light" : "dark"));
  $("#theme-toggle")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(next);
    try { localStorage.setItem("portfolio-theme", next); } catch {}
  });
}
function initDrawer() {
  const toggle = $("#menu-toggle"), drawer = $("#mobile-drawer"), backdrop = $("#drawer-backdrop"), close = $("#drawer-close");
  if (!toggle || !drawer || !backdrop) return;
  let priorFocus = null;
  const setOpen = (open) => {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.inert = !open;
    toggle.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { priorFocus = document.activeElement; close?.focus(); }
    else (priorFocus || toggle).focus();
  };
  toggle.addEventListener("click", () => setOpen(true));
  close?.addEventListener("click", () => setOpen(false));
  backdrop.addEventListener("click", () => setOpen(false));
  $$(".drawer-link", drawer).forEach(link => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", event => {
    if (!drawer.classList.contains("is-open")) return;
    if (event.key === "Escape") { setOpen(false); return; }
    if (event.key !== "Tab") return;
    const focusable = $$('a[href],button:not([disabled])', drawer);
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
}
function renderProjects(filter="all") {
  const grid = $("#projects-grid");
  if (!grid) return;
  const projects = filter === "all" ? PROJECTS : PROJECTS.filter(item => item.category === filter);
  if (!projects.length) { grid.innerHTML = '<p class="muted">No projects in this category yet.</p>'; return; }
  grid.innerHTML = projects.map(project => `<article class="glass-card project-card" tabindex="0" data-project-id="${project.id}" aria-label="View details for ${project.title}"><div class="project-banner">${createProjectBannerSVG(project)}</div><div class="project-content"><span class="project-cat">${project.categoryLabel}</span><h3>${project.title}</h3><p class="project-summary">${project.summary}</p><div class="project-badges">${project.tags.map(tag=>`<span class="mini-badge">${tag}</span>`).join("")}</div><div class="project-footer"><div class="project-links"><a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-modal>Live Demo ↗</a><a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="text-link" data-stop-modal>Source</a></div><span class="details-hint">Details +</span></div></div></article>`).join("");
}
function initProjects() {
  const grid=$("#projects-grid"), modal=$("#project-modal"), dialog=$(".modal-dialog",modal), close=$("#modal-close",modal);
  if (!grid || !modal) return;
  renderProjects();
  let opener=null, previousOverflow="";
  $$(".filter-btn").forEach((button,index,buttons)=>{
    button.addEventListener("click",()=>{buttons.forEach(item=>{item.classList.remove("is-active");item.setAttribute("aria-selected","false")});button.classList.add("is-active");button.setAttribute("aria-selected","true");renderProjects(button.dataset.filter||"all")});
    button.addEventListener("keydown",event=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(event.key))return;event.preventDefault();const next=event.key==="Home"?0:event.key==="End"?buttons.length-1:(index+(event.key==="ArrowRight"?1:buttons.length-1))%buttons.length;buttons[next].focus();buttons[next].click()});
  });
  const open = id => {
    const project=PROJECTS.find(item=>item.id===id); if(!project)return;
    opener=document.activeElement; previousOverflow=document.body.style.overflow;
    $("#modal-banner").innerHTML=createProjectBannerSVG(project); $("#modal-category").textContent=project.categoryLabel; $("#modal-title").textContent=project.title; $("#modal-challenge").textContent=project.challenge; $("#modal-solution").textContent=project.solution;
    $("#modal-features").innerHTML=project.features.map(feature=>`<li>${feature}</li>`).join(""); $("#modal-tags").innerHTML=project.tags.map(tag=>`<span class="tech-pill">${tag}</span>`).join(""); $("#modal-demo").href=project.demoUrl; $("#modal-repo").href=project.repoUrl;
    modal.hidden=false; document.body.style.overflow="hidden"; close?.focus();
  };
  const dismiss=()=>{if(modal.hidden)return;modal.hidden=true;document.body.style.overflow=previousOverflow;opener?.focus()};
  grid.addEventListener("click",event=>{if(event.target.closest("[data-stop-modal]"))return;const card=event.target.closest(".project-card");if(card)open(card.dataset.projectId)});
  grid.addEventListener("keydown",event=>{if(!["Enter"," "].includes(event.key))return;const card=event.target.closest(".project-card");if(card&&!event.target.closest("a")){event.preventDefault();open(card.dataset.projectId)}});
  close?.addEventListener("click",dismiss);modal.addEventListener("click",event=>{if(event.target.matches("[data-close-modal]"))dismiss()});
  document.addEventListener("keydown",event=>{if(modal.hidden)return;if(event.key==="Escape"){dismiss();return}if(event.key!=="Tab")return;const items=$$('a[href],button:not([disabled])',dialog);if(!items.length){event.preventDefault();dialog.focus();return}const first=items[0],last=items.at(-1);if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}});
}
function initContact() {
  const email=$("#email-display"),copy=$("#copy-email-btn"),form=$("#contact-form"),status=$("#form-status"),submit=$("#submit-btn");
  copy?.addEventListener("click",async()=>{const address=email?.textContent.trim()||"";try{await navigator.clipboard.writeText(address);$("#toast-text").textContent="Email copied to clipboard"}catch{$("#toast-text").textContent=`Email: ${address}`}const toast=$("#toast");toast.hidden=false;setTimeout(()=>toast.hidden=true,2800)});
  if(!form)return;
  const validators={name:value=>value.trim().length>=2?"":"Please enter your name (at least 2 characters).",email:value=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())?"":"Please enter a valid email address.",subject:value=>value.trim().length>=3?"":"Please add a brief subject.",message:value=>value.trim().length>=10?"":"Message must be at least 10 characters."};
  form.addEventListener("input",event=>{const field=event.target;if(!field.name||!validators[field.name])return;field.removeAttribute("aria-invalid");const error=$("#error-"+field.name);if(error)error.textContent=""});
  form.addEventListener("submit",async event=>{event.preventDefault();status.textContent="";const data=new FormData(form);let invalid=null;for(const [field,validate] of Object.entries(validators)){const input=form.elements.namedItem(field),message=validate(String(data.get(field)||"")),error=$("#error-"+field);if(error)error.textContent=message;input.setAttribute("aria-invalid",String(Boolean(message)));if(message&&!invalid)invalid=input}if(invalid){status.textContent="Please correct the highlighted fields.";invalid.focus();return}if(!CONTACT_ENDPOINT){status.textContent="Your message is valid, but this form is not connected to an email service yet. Please email aliyumakama04@gmail.com directly.";return}submit.disabled=true;submit.textContent="Sending…";try{const response=await fetch(CONTACT_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.fromEntries(data.entries()))});if(!response.ok)throw new Error("Request failed");status.textContent="Message sent! I will reply soon.";form.reset()}catch{status.textContent="Could not send right now. Please email me directly instead."}finally{submit.disabled=false;submit.textContent="Validate Message"}});
}
function initReveal(){const elements=$$(".reveal");if(prefersReducedMotion||!("IntersectionObserver" in window)){elements.forEach(element=>element.classList.add("is-visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12});elements.forEach(element=>observer.observe(element))}
function initTerminal(){const output=$("#terminal-output"),card=$("#terminal-card");if(output){if(prefersReducedMotion)output.textContent=TERMINAL_PROFILE;else{let index=0;const type=()=>{output.textContent=TERMINAL_PROFILE.slice(0,index);index+=2;if(index<=TERMINAL_PROFILE.length)setTimeout(type,22)};type()}}if(card&&!prefersReducedMotion){card.addEventListener("mousemove",event=>{const rect=card.getBoundingClientRect(),x=(event.clientX-rect.left)/rect.width-.5,y=(event.clientY-rect.top)/rect.height-.5;card.style.transform=`perspective(900px) rotateX(${(-y*5).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg)`});card.addEventListener("mouseleave",()=>card.style.transform="")}}
document.addEventListener("DOMContentLoaded",()=>{$("#year").textContent=String(new Date().getFullYear());initTheme();initDrawer();initTerminal();initProjects();initContact();initReveal()});
