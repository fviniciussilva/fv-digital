const FERNANDO_WHATSAPP = "5511939432371";
const NICHES = window.FV_NICHES;

let activeNiche = "barbearia";
let simState = { step: 0, s: "", u: "", t: "" };
let messages = [];
let isTyping = false;

const viewportEl = document.getElementById("sim-chat-viewport");
const repliesEl = document.getElementById("sim-chat-replies");
const titleEl = document.getElementById("sim-store-title");
const openFullStoreLink = document.getElementById("sim-open-full-store");
const tabsContainer = document.getElementById("sim-niche-tabs");
const quickNicheSelect = document.getElementById("quick-store-niche");

function nowTime() {
  const d = new Date();
  return d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function formatBold(txt) {
  return String(txt).replace(/\*(.*?)\*/g, "<strong>$1</strong>");
}

// Populate 10 niches in simulator tabs and quick hero builder
function initNichesUI() {
  const keys = Object.keys(NICHES);

  tabsContainer.innerHTML = keys
    .map(
      (k) =>
        `<button type="button" class="niche-chip ${k === activeNiche ? "active" : ""}" data-niche="${k}">${NICHES[k].shortLabel}</button>`
    )
    .join("");

  quickNicheSelect.innerHTML = keys
    .map((k) => `<option value="${k}">${NICHES[k].label}</option>`)
    .join("");

  tabsContainer.querySelectorAll(".niche-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      tabsContainer.querySelectorAll(".niche-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      startSimulation(chip.dataset.niche);
    });
  });
}

function startSimulation(nicheKey) {
  activeNiche = nicheKey;
  const cfg = NICHES[activeNiche];
  simState = { step: 0, s: "", u: "", t: "" };
  isTyping = false;

  titleEl.textContent = `Assistente • ${cfg.defaultName}`;
  openFullStoreLink.href = `demo.html?nicho=${encodeURIComponent(activeNiche)}&loja=${encodeURIComponent(cfg.defaultName)}&bairro=Cambuci`;

  const firstText = cfg.botSteps[0].bot(cfg.defaultName, simState);
  messages = [{ role: "bot", text: firstText, time: nowTime() }];
  renderSimulation();
}

function renderSimulation() {
  const cfg = NICHES[activeNiche];

  let html = messages
    .map(
      (m) => `
      <div class="bubble ${m.role === "bot" ? "bubble-bot" : "bubble-user"}">
        ${formatBold(m.text)}
        <span class="bubble-time">${m.time}</span>
      </div>`
    )
    .join("");

  if (isTyping) {
    html += `
      <div class="bubble bubble-bot" aria-label="Digitando">
        <div class="typing-dots"><span></span><span></span><span></span></div>
      </div>`;
  }

  viewportEl.innerHTML = html;
  viewportEl.scrollTop = viewportEl.scrollHeight;

  const currentStep = cfg.botSteps[simState.step];
  if (isTyping) {
    repliesEl.innerHTML = `<span style="font-size: 0.78rem; color: var(--ink-muted);">Assistente digitando resposta...</span>`;
    return;
  }

  repliesEl.innerHTML = currentStep.opts
    .map(
      (opt, idx) =>
        `<button type="button" class="reply-btn" data-idx="${idx}">${opt.label}</button>`
    )
    .join("");

  repliesEl.querySelectorAll(".reply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opt = currentStep.opts[Number(btn.dataset.idx)];
      if (opt.next === 0) {
        startSimulation(activeNiche);
        return;
      }
      if (opt.s) simState.s = opt.s;
      if (opt.u) simState.u = opt.u;
      if (opt.t) simState.t = opt.t;

      messages.push({ role: "user", text: opt.label, time: nowTime() });
      simState.step = opt.next;
      isTyping = true;
      renderSimulation();

      setTimeout(() => {
        isTyping = false;
        const nextStep = cfg.botSteps[simState.step];
        const reply = nextStep.bot(cfg.defaultName, simState);
        messages.push({ role: "bot", text: reply, time: nowTime() });
        renderSimulation();
      }, 420);
    });
  });
}

// Instant Hero Form -> Opens personalized demo.html
document.getElementById("instant-preview-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const storeName = document.getElementById("quick-store-name").value.trim() || NICHES[quickNicheSelect.value].defaultName;
  const niche = quickNicheSelect.value;
  const url = `demo.html?nicho=${encodeURIComponent(niche)}&loja=${encodeURIComponent(storeName)}&bairro=S%C3%A3o%20Paulo`;
  window.location.href = url;
});

document.getElementById("sim-reset-btn").addEventListener("click", () => startSimulation(activeNiche));

// ROI Calculator Logic
const roiOrdersEl = document.getElementById("roi-orders");
const roiTicketEl = document.getElementById("roi-ticket");

function updateROI() {
  const ordersPerDay = Number(roiOrdersEl.value);
  const ticket = Number(roiTicketEl.value);
  document.getElementById("roi-orders-val").textContent = `${ordersPerDay} por dia`;
  document.getElementById("roi-ticket-val").textContent = `R$ ${ticket}`;

  // 26 active days/month * 30% direct conversion * 23% saved fees/recovered margin
  const monthlyGross = ordersPerDay * ticket * 26;
  const monthlySaved = Math.round(monthlyGross * 0.30 * 0.23);
  const yearlySaved = monthlySaved * 12;
  const paybackDays = Math.max(2, Math.round((550 / monthlySaved) * 30));

  document.getElementById("roi-monthly-saving").textContent = `R$ ${monthlySaved.toLocaleString("pt-BR")} / mês`;
  document.getElementById("roi-yearly-saving").textContent = `Mais de R$ ${yearlySaved.toLocaleString("pt-BR")} recuperados em 1 ano!`;
  document.getElementById("roi-payback-text").textContent =
    paybackDays <= 30
      ? `⚡ O pacote completo de R$ 550 se paga sozinho em apenas ${paybackDays} dias!`
      : `⚡ O investimento único retorna rápido e fica 100% livre para você o resto do ano!`;
}

[roiOrdersEl, roiTicketEl].forEach((el) => el.addEventListener("input", updateROI));

// Plan Buttons -> Fernando's WhatsApp
document.querySelectorAll(".plan-select-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    const text = encodeURIComponent(
      `Olá Fernando! Vi sua página FV.Digital e quero fechar o pacote *${plan}* para o meu comércio. Como fazemos para iniciar hoje?`
    );
    window.open(`https://wa.me/${FERNANDO_WHATSAPP}?text=${text}`, "_blank");
  });
});

// FAQ Accordion
document.querySelectorAll("#main-faq-list .faq-item").forEach((item) => {
  const trigger = item.querySelector(".faq-trigger");
  trigger.addEventListener("click", () => {
    const isOpen = item.classList.toggle("open");
    trigger.querySelector("span:last-child").textContent = isOpen ? "−" : "+";
  });
});

// Mobile Drawer & Sticky Header
const headerEl = document.getElementById("site-header");
const drawerEl = document.getElementById("mobile-drawer");
document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  drawerEl.classList.toggle("open");
});
drawerEl.querySelectorAll(".drawer-link").forEach((l) =>
  l.addEventListener("click", () => drawerEl.classList.remove("open"))
);

window.addEventListener("scroll", () => {
  headerEl.classList.toggle("scrolled", window.scrollY > 12);
});

// Theme Toggle (Light / Dark)
const themeBtn = document.getElementById("theme-toggle-btn");
const savedMode = localStorage.getItem("fv_theme_mode") || "light";
if (savedMode === "dark") {
  document.documentElement.setAttribute("data-mode", "dark");
  themeBtn.textContent = "☀️";
}
themeBtn.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-mode") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-mode");
    localStorage.setItem("fv_theme_mode", "light");
    themeBtn.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-mode", "dark");
    localStorage.setItem("fv_theme_mode", "dark");
    themeBtn.textContent = "☀️";
  }
});

// Scroll Reveal Observer
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
}

initNichesUI();
startSimulation("barbearia");
updateROI();
