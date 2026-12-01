const FERNANDO_WHATSAPP = "5511939432371";
const FERNANDO_EMAIL = "fv050795@gmail.com";

const FLOWS = {
  barbearia: {
    title: "Atendimento Rápido • Barbearia",
    steps: [
      {
        bot: "Olá! Bem-vindo à Barbearia 💈 Qual serviço você quer agendar hoje?",
        options: [
          { label: "Corte + Barba (R$ 75)", next: 1, summary: "Corte + Barba (R$ 75)" },
          { label: "Corte Degradê (R$ 45)", next: 1, summary: "Corte Degradê (R$ 45)" }
        ]
      },
      {
        bot: "Perfeito! Qual horário fica melhor para você?",
        options: [
          { label: "Hoje às 18h00", next: 2, slot: "Hoje às 18h00" },
          { label: "Amanhã às 10h30", next: 2, slot: "Amanhã às 10h30" }
        ]
      },
      {
        bot: (state) => `Prontinho! ✅ Seu agendamento de ${state.summary} para ${state.slot} já chega formatado no WhatsApp do barbeiro só para confirmar!`,
        options: [
          { label: "Testar outro exemplo", next: 0 }
        ]
      }
    ]
  },
  delivery: {
    title: "Cardápio Direto • Delivery Sem Taxa",
    steps: [
      {
        bot: "Bateu a fome? 🍔 Peça direto pelo nosso site e ganhe bebida ou adicional grátis no Pix:",
        options: [
          { label: "Combo Duplo + Fritas (R$ 42,90)", next: 1, summary: "Combo Duplo (R$ 42,90)" },
          { label: "Combo Família 4 Pessoas (R$ 89,90)", next: 1, summary: "Combo Família (R$ 89,90)" }
        ]
      },
      {
        bot: "Deseja entrega em casa ou retirada rápida no balcão?",
        options: [
          { label: "Entrega Delivery (Pix)", next: 2, slot: "Entrega Delivery • Pix" },
          { label: "Retirada no Balcão (15 min)", next: 2, slot: "Retirada no Balcão" }
        ]
      },
      {
        bot: (state) => `Pedido fechado! 🧾 ${state.summary} (${state.slot}) cai direto no WhatsApp da cozinha — economizando até 25% de taxa de app!`,
        options: [
          { label: "Testar outro exemplo", next: 0 }
        ]
      }
    ]
  },
  clinica: {
    title: "Recepção Digital • Clínica & Estética",
    steps: [
      {
        bot: "Olá! Seja bem-vindo(a) ✨ Qual avaliação você gostaria de agendar?",
        options: [
          { label: "Avaliação Odontológica Geral", next: 1, summary: "Avaliação Geral" },
          { label: "Clareamento / Estética", next: 1, summary: "Clareamento / Estética" }
        ]
      },
      {
        bot: "Qual período você prefere para nossa equipe separar sua vaga?",
        options: [
          { label: "Período da Manhã", next: 2, slot: "Turno da Manhã" },
          { label: "Final da Tarde (pós 17h)", next: 2, slot: "Final da Tarde" }
        ]
      },
      {
        bot: (state) => `Excelente! ✅ A recepção já recebe no WhatsApp seu interesse em ${state.summary} (${state.slot}) para confirmar imediatamente.`,
        options: [
          { label: "Testar outro exemplo", next: 0 }
        ]
      }
    ]
  }
};

let activeNiche = "barbearia";
let simState = { step: 0, summary: "", slot: "" };
let messages = [];

const viewportEl = document.getElementById("sim-chat-viewport");
const repliesEl = document.getElementById("sim-chat-replies");
const titleEl = document.getElementById("sim-store-title");

function startSimulation(nicheKey) {
  activeNiche = nicheKey;
  simState = { step: 0, summary: "", slot: "" };
  const flow = FLOWS[activeNiche];
  titleEl.textContent = flow.title;
  const firstMsg = typeof flow.steps[0].bot === "function" ? flow.steps[0].bot(simState) : flow.steps[0].bot;
  messages = [{ role: "bot", text: firstMsg }];
  renderSimulation();
}

function renderSimulation() {
  const flow = FLOWS[activeNiche];
  viewportEl.innerHTML = messages
    .map((m) => `<div class="bubble ${m.role === "bot" ? "bubble-bot" : "bubble-user"}">${m.text}</div>`)
    .join("");

  const currentStep = flow.steps[simState.step];
  repliesEl.innerHTML = currentStep.options
    .map((opt, idx) => `<button type="button" class="reply-btn" id="sim-opt-${idx}" data-idx="${idx}">${opt.label}</button>`)
    .join("");

  repliesEl.querySelectorAll(".reply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const opt = currentStep.options[Number(btn.dataset.idx)];
      if (opt.next === 0) {
        startSimulation(activeNiche);
        return;
      }
      if (opt.summary) simState.summary = opt.summary;
      if (opt.slot) simState.slot = opt.slot;
      messages.push({ role: "user", text: opt.label });
      simState.step = opt.next;
      const nextStep = flow.steps[simState.step];
      const botReply = typeof nextStep.bot === "function" ? nextStep.bot(simState) : nextStep.bot;
      messages.push({ role: "bot", text: botReply });
      renderSimulation();
    });
  });
}

document.querySelectorAll(".niche-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".niche-chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    startSimulation(chip.dataset.niche);
  });
});

document.getElementById("sim-reset-btn").addEventListener("click", () => {
  startSimulation(activeNiche);
});

document.querySelectorAll(".plan-select-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const plan = btn.dataset.plan;
    const text = encodeURIComponent(`Olá Fernando! Vi sua página e tenho interesse no pacote *${plan}* para o meu comércio. Podemos conversar?`);
    if (FERNANDO_WHATSAPP && FERNANDO_WHATSAPP !== "5511999999999") {
      window.open(`https://wa.me/${FERNANDO_WHATSAPP}?text=${text}`, "_blank");
    } else {
      window.location.href = `mailto:${FERNANDO_EMAIL}?subject=${encodeURIComponent("Interesse: " + plan)}&body=${text}`;
    }
  });
});

startSimulation("barbearia");
