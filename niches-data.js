// Base completa de 10 nichos locais de alta conversão para FV.Digital
window.FV_NICHES = {
  barbearia: {
    label: "💈 Barbearia & Studio Masculino",
    shortLabel: "💈 Barbearia",
    accent: "hsl(28, 76%, 36%)",
    accentSoft: "hsl(32, 60%, 93%)",
    defaultName: "Barbearia Dom Pedro",
    defaultPromo: "🔥 Combo Corte + Barba com bebida cortesia agendando pelo site!",
    pain: "parar o corte na metade toda hora pra responder preço e horário no WhatsApp",
    actionVerb: "Agendar Horário",
    cartTitle: "Seu Agendamento",
    modeType: "booking",
    subtitle: "Escolha seu serviço, adicione opcionais e reserve seu horário em menos de 30 segundos direto no WhatsApp — sem fila de espera.",
    hours: "Ter a Sáb • 09h às 20h",
    rating: "4.9 (142 avaliações)",
    categories: ["Destaques", "Cortes", "Barba & Combos"],
    services: [
      { id: "b1", cat: "Destaques", name: "Combo Corte + Barba Terapia", desc: "Corte completo + toalha quente, ozônio e massagem facial", duration: "55 min", price: 75, badge: "Campeão" },
      { id: "b2", cat: "Cortes", name: "Corte Degradê / Navalhado", desc: "Acabamento milimétrico na navalha + lavagem especial", duration: "40 min", price: 45, badge: "Mais pedido" },
      { id: "b3", cat: "Cortes", name: "Corte Social Clássico", desc: "Tesoura e máquina com finalização em pomada matte", duration: "35 min", price: 40, badge: "" },
      { id: "b4", cat: "Barba & Combos", name: "Barba Rústica / Alinhamento", desc: "Modelagem com vapor de ozônio + óleo hidratante", duration: "30 min", price: 38, badge: "" },
      { id: "b5", cat: "Destaques", name: "Dia do Noivo / VIP Completo", desc: "Corte + Barba + Sobrancelha + Limpeza de pele express", duration: "1h20", price: 110, badge: "VIP" },
      { id: "b6", cat: "Cortes", name: "Corte Infantil (Kids)", desc: "Atendimento paciente com horário marcado sem espera", duration: "35 min", price: 42, badge: "" }
    ],
    addons: [
      { id: "ab1", name: "Sobrancelha na Pinça/Navalha", price: 15 },
      { id: "ab2", name: "Hidratação Capilar Express", price: 20 },
      { id: "ab3", name: "Pomada Modeladora (Levar p/ casa)", price: 35 }
    ],
    reviews: [
      { author: "Lucas M.", text: "Agendei pelo link em 20 segundos, cheguei e já sentei na cadeira sem esperar nada. Nota 10!" },
      { author: "Rodrigo S.", text: "Degradê impecável e a toalha quente na barba faz toda a diferença." }
    ],
    faqs: [
      { q: "Preciso pagar adiantado para agendar?", a: "Não precisa! Você pode garantir o horário pelo WhatsApp e pagar via Pix ou cartão direto na barbearia (ou pagar antes com 5% OFF no Pix)." },
      { q: "E se eu precisar remarcar meu horário?", a: "Basta avisar no nosso WhatsApp com até 1 hora de antecedência que reagendamos sem custo." }
    ],
    botSteps: [
      {
        bot: (n) => `Fala, campeão! Bem-vindo ao autoatendimento da *${n}* 💈 Qual serviço vamos deixar na régua hoje?`,
        opts: [
          { label: "✂️ Combo Corte + Barba (R$ 75)", next: 1, s: "Combo Corte + Barba (R$ 75)" },
          { label: "💈 Corte Degradê (R$ 45)", next: 1, s: "Corte Degradê (R$ 45)" },
          { label: "🧔 Só Barba Terapia (R$ 38)", next: 1, s: "Barba Terapia (R$ 38)" }
        ]
      },
      {
        bot: () => "Quer incluir sobrancelha na navalha (+R$ 15) pra fechar o visual completo?",
        opts: [
          { label: "🔥 Sim, incluir Sobrancelha (+R$ 15)", next: 2, u: "c/ Sobrancelha (+R$ 15)" },
          { label: "Só o serviço principal mesmo", next: 2, u: "Sem adicionais" }
        ]
      },
      {
        bot: () => "Show! Qual período fica melhor na sua agenda?",
        opts: [
          { label: "Hoje no fim da tarde", next: 3, t: "Hoje (Fim da tarde)" },
          { label: "Amanhã pela manhã", next: 3, t: "Amanhã (Manhã)" },
          { label: "Sábado", next: 3, t: "Sábado" }
        ]
      },
      {
        bot: (n, st) => `Horário pré-separado! ✅ Resumo: *${st.s}* (${st.u}) para *${st.t}*. Clicando em finalizar, já cai mastigado no WhatsApp da *${n}*!`,
        opts: [{ label: "🔄 Simular outro agendamento", next: 0 }]
      }
    ]
  },

  salao: {
    label: "💅 Salão de Beleza, Unhas & Cílios",
    shortLabel: "💅 Salão & Cílios",
    accent: "hsl(342, 62%, 42%)",
    accentSoft: "hsl(342, 55%, 94%)",
    defaultName: "Studio Bela Essência",
    defaultPromo: "✨ Ganhe hidratação de cutículas ou design de sobrancelha fechando combo pelo site!",
    pain: "perder cliente que manda DM no Instagram enquanto você está atendendo outra cliente",
    actionVerb: "Reservar Horário",
    cartTitle: "Seus Procedimentos",
    modeType: "booking",
    subtitle: "Confira valores transparentes, monte seu pacote de beleza e agende sem esperar retorno demorado no WhatsApp.",
    hours: "Ter a Sáb • 09h às 19h30",
    rating: "5.0 (198 avaliações)",
    categories: ["Mais Pedidos", "Unhas & Pés", "Cílios & Cabelo"],
    services: [
      { id: "s1", cat: "Mais Pedidos", name: "Extensão de Cílios Volume Brasileiro", desc: "Fios tecnológicos leves com alta durabilidade e olhar marcante", duration: "1h30", price: 135, badge: "Favorito" },
      { id: "s2", cat: "Unhas & Pés", name: "Alongamento em Fibra de Vidro", desc: "Acabamento natural super resistente + esmaltação em gel", duration: "1h45", price: 150, badge: "Alta procura" },
      { id: "s3", cat: "Unhas & Pés", name: "Combo Pé + Mão Tradicional", desc: "Cuticulagem perfeita com materiais 100% esterilizados em autoclave", duration: "1h00", price: 65, badge: "" },
      { id: "s4", cat: "Cílios & Cabelo", name: "Escova Modelada + Cronograma Capilar", desc: "Tratamento reconstrutor profundo com brilho espelhado", duration: "1h10", price: 95, badge: "" },
      { id: "s5", cat: "Mais Pedidos", name: "Design de Sobrancelhas + Henna/Tintura", desc: "Mapeamento facial personalizado para valorizar seu olhar", duration: "40 min", price: 55, badge: "Express" },
      { id: "s6", cat: "Unhas & Pés", name: "Spa dos Pés Relaxante", desc: "Esfoliação, hidratação térmica com parafina e massagem", duration: "45 min", price: 70, badge: "" }
    ],
    addons: [
      { id: "as1", name: "Esmaltação em Gel (Longa duração)", price: 25 },
      { id: "as2", name: "Buço com Linha Egípcia", price: 18 },
      { id: "as3", name: "Ampola de Nutrição Importada", price: 30 }
    ],
    reviews: [
      { author: "Camila F.", text: "Amei poder escolher todos os serviços no celular já vendo o valor certinho antes de chamar!" },
      { author: "Juliana R.", text: "Cílios impecáveis, duraram quase um mês inteiro intactos." }
    ],
    faqs: [
      { q: "Os materiais são esterilizados?", a: "Sim! 100% dos alicates e instrumentais passam por autoclave hospitalar em envelopes individuais." },
      { q: "Aceitam cartão e Pix?", a: "Sim! Aceitamos Pix (com 5% de desconto nos combos), débito e crédito parcelado." }
    ],
    botSteps: [
      {
        bot: (n) => `Oi, maravilhosa! ✨ Bem-vinda ao agendamento rápido do *${n}*. Qual procedimento você deseja agendar?`,
        opts: [
          { label: "👁️ Extensão de Cílios (R$ 135)", next: 1, s: "Extensão de Cílios (R$ 135)" },
          { label: "💅 Fibra de Vidro (R$ 150)", next: 1, s: "Alongamento Fibra (R$ 150)" },
          { label: "✨ Pé + Mão Completo (R$ 65)", next: 1, s: "Pé + Mão (R$ 65)" }
        ]
      },
      {
        bot: () => "Deseja aproveitar pra incluir Design de Sobrancelhas ou Esmaltação em Gel na mesma visita?",
        opts: [
          { label: "💖 Sim, incluir adicional!", next: 2, u: "Com procedimento adicional" },
          { label: "Apenas o principal hoje", next: 2, u: "Procedimento individual" }
        ]
      },
      {
        bot: () => "Qual turno fica mais confortável pra você?",
        opts: [
          { label: "Manhã (09h às 12h)", next: 3, t: "Manhã" },
          { label: "Tarde (13h às 17h)", next: 3, t: "Tarde" },
          { label: "Fim do dia / Sábado", next: 3, t: "Fim do dia / Sábado" }
        ]
      },
      {
        bot: (n, st) => `Tudo anotado! 🌷 Seu pré-agendamento de *${st.s}* (${st.u} • *${st.t}*) já segue direto para a recepção do *${n}* confirmar!`,
        opts: [{ label: "🔄 Testar novamente", next: 0 }]
      }
    ]
  },

  delivery: {
    label: "🍔 Hamburgueria & Pizzaria (Delivery)",
    shortLabel: "🍔 Delivery",
    accent: "hsl(14, 82%, 42%)",
    accentSoft: "hsl(18, 80%, 94%)",
    defaultName: "Brasa & Sabor Artesanal",
    defaultPromo: "🛵 Peça direto pelo nosso site e ganhe 5% OFF no Pix + Maionese da Casa grátis!",
    pain: "entregar até 27% do faturamento em taxas de iFood nas recompras dos clientes fiéis do bairro",
    actionVerb: "Adicionar ao Pedido",
    cartTitle: "Sacola de Delivery",
    modeType: "order",
    subtitle: "Cardápio oficial direto da nossa cozinha: preços menores que nos aplicativos, montagem personalizada e entrega quentinha.",
    hours: "Ter a Dom • 18h às 23h45",
    rating: "4.9 (318 pedidos avaliados)",
    categories: ["Combos Campeões", "Artesanais / Pizzas", "Porções & Bebidas"],
    services: [
      { id: "d1", cat: "Combos Campeões", name: "Combo Casal Duplo Smash + Fritas Grande", desc: "2 Burgers Duplos no brioche selado + Fritas crocantes c/ cheddar e bacon + 2 Latas", duration: "30-40 min", price: 64.90, badge: "Mais vendido" },
      { id: "d2", cat: "Combos Campeões", name: "Combo Família 4 Burgers + Refri 2L", desc: "4 Smash Burgers suculentos + Porção grande de fritas + Guaraná ou Coca 2L", duration: "35-45 min", price: 109.90, badge: "Economia R$ 24" },
      { id: "d3", cat: "Artesanais / Pizzas", name: "Monster Bacon Caramelizado 180g", desc: "Blend angus 180g na brasa, queijo prato duplo, farofa de bacon e cebola caramelizada", duration: "25-35 min", price: 34.90, badge: "Chef" },
      { id: "d4", cat: "Artesanais / Pizzas", name: "Clássico Salada Especial 180g", desc: "Pão brioche, blend 180g, american cheese, alface crocante, tomate e molho secreto", duration: "25-35 min", price: 29.90, badge: "" },
      { id: "d5", cat: "Porções & Bebidas", name: "Batata Rústica c/ Costela Desfiada", desc: "400g de batata temperada com páprica, cheddar inglês e costela defumada", duration: "25 min", price: 32.90, badge: "Top" },
      { id: "d6", cat: "Porções & Bebidas", name: "Milkshake Artesanal Ninho c/ Avelã 400ml", desc: "Batido na hora com sorvete cremoso e borda generosa de creme de avelã", duration: "15 min", price: 21.90, badge: "" }
    ],
    addons: [
      { id: "ad1", name: "Extra Bacon em Tiras Crocantes", price: 6.00 },
      { id: "ad2", name: "Pote Extra Maionese Defumada", price: 4.50 },
      { id: "ad3", name: "Refrigerante 2 Litros Gelado", price: 14.00 }
    ],
    reviews: [
      { author: "Felipe T.", text: "Pedi direto pelo link deles, saiu R$ 15 mais barato que no app e chegou estalando de quente em 28 min!" },
      { author: "Mariana L.", text: "Super prático montar o pedido e já copiar o Pix na hora sem cadastro chato." }
    ],
    faqs: [
      { q: "Por que pedir pelo site é mais vantajoso que no aplicativo?", a: "Porque sem os 25% de comissão das plataformas, conseguimos dar desconto direto pra você e mandar mimo da casa!" },
      { q: "Qual o tempo médio de entrega na região?", a: "Entre 25 e 40 minutos com motoboy próprio saindo direto da chapa." }
    ],
    botSteps: [
      {
        bot: (n) => `Bateu aquela fome? 🍔 Bem-vindo ao Pedido Direto do *${n}*! O que vamos mandar pra sua casa hoje?`,
        opts: [
          { label: "🔥 Combo Casal + Fritas (R$ 64,90)", next: 1, s: "Combo Casal (R$ 64,90)" },
          { label: "👨‍👩‍👧‍👦 Combo Família + 2L (R$ 109,90)", next: 1, s: "Combo Família (R$ 109,90)" },
          { label: "🥓 Monster Bacon 180g (R$ 34,90)", next: 1, s: "Monster Bacon (R$ 34,90)" }
        ]
      },
      {
        bot: () => "Quer turbinar com Bacon Extra + Maionese Defumada da casa (+R$ 8,00)?",
        opts: [
          { label: "😋 Com certeza! Adicionar (+R$ 8)", next: 2, u: "c/ Bacon + Maionese Extra" },
          { label: "Mandar padrão mesmo", next: 2, u: "Padrão" }
        ]
      },
      {
        bot: () => "Prefere entrega rápida em casa ou retirar no balcão em 15 minutos?",
        opts: [
          { label: "🛵 Entrega Delivery (Pix c/ 5% OFF)", next: 3, t: "Delivery • Pix c/ Desconto" },
          { label: "🏪 Retirada no Balcão (Taxa Zero)", next: 3, t: "Retirada Balcão" }
        ]
      },
      {
        bot: (n, st) => `Comanda pronta! 🧾 *${st.s}* (${st.u} • *${st.t}*) já cai formatada na impressora/WhatsApp do *${n}* — 100% livre de taxas!`,
        opts: [{ label: "🔄 Montar outro pedido", next: 0 }]
      }
    ]
  },

  acai: {
    label: "🍧 Açaiteria, Sorveteria & Cafeteria",
    shortLabel: "🍧 Açaiteria",
    accent: "hsl(328, 70%, 38%)",
    accentSoft: "hsl(328, 60%, 94%)",
    defaultName: "Açaí & Cia Express",
    defaultPromo: "🍓 Pedido Direto: Ganhe Leite em Pó ou Paçoca extra grátis pedindo fora do app!",
    pain: "deixar metade do lucro líquido de cada copo de 300ml nas taxas de entrega e comissão do iFood",
    actionVerb: "Montar Copo",
    cartTitle: "Seu Pedido Gelado",
    modeType: "order",
    subtitle: "Açaí cremoso montado em camadas generosas na balança! Escolha o tamanho, capriche nos complementos e receba rapidinho.",
    hours: "Todos os dias • 12h às 22h30",
    rating: "4.9 (275 clientes fãs)",
    categories: ["Combos Economia", "Copos Individuais", "Potes & Bebidas"],
    services: [
      { id: "a1", cat: "Copos Individuais", name: "Copo 500ml — O Queridinho (410g)", desc: "Camadas intercaladas com até 4 acompanhamentos clássicos inclusos", duration: "20-30 min", price: 31.90, badge: "Campeão" },
      { id: "a2", cat: "Combos Economia", name: "Combo Casal (2x Copos 300ml)", desc: "2 copos caprichados de 250g cada com paçoca, banana, granola e leite em pó", duration: "20-30 min", price: 38.90, badge: "Desconto R$ 5" },
      { id: "a3", cat: "Combos Economia", name: "Combo Família (2x 500ml + 1x 300ml)", desc: "Mais de 1kg de açaí em camadas para dividir com todo mundo em uma única entrega", duration: "25-35 min", price: 74.90, badge: "Super Combo" },
      { id: "a4", cat: "Copos Individuais", name: "Copo 300ml — Na Medida (250g)", desc: "Ideal para matar a vontade rápida com até 3 complementos grátis", duration: "20 min", price: 21.90, badge: "" },
      { id: "a5", cat: "Copos Individuais", name: "Copo 700ml — O Monstro", desc: "Para quem tem fome de verdade! Até 6 acompanhamentos em camadas", duration: "25 min", price: 44.90, badge: "Gigante" },
      { id: "a6", cat: "Potes & Bebidas", name: "Pote 2 Litros Puro Cremoso", desc: "Zero cristais de gelo, pronto para guardar no freezer da família", duration: "20 min", price: 59.90, badge: "" }
    ],
    addons: [
      { id: "aa1", name: "Camada Generosa Creme de Avelã", price: 7.00 },
      { id: "aa2", name: "Morango Fresco Picado", price: 5.50 },
      { id: "aa3", name: "Leite Condensado + Leite Ninho Extra", price: 5.00 }
    ],
    reviews: [
      { author: "Beatriz N.", text: "Vem recheio do fundo até o topo de verdade, pesadinho e não chega derretido!" },
      { author: "Gustavo P.", text: "O Combo Família salvou o domingo aqui em casa e pedir pelo link foi super rápido." }
    ],
    faqs: [
      { q: "O açaí vem montado em camadas mesmo?", a: "Sim! Pesamos cada etapa na balança: base de recheio, açaí, camada central generosa, mais açaí e finalização no topo!" },
      { q: "Chega geladinho na entrega?", a: "Sim, usamos embalagem térmica lacrada para chegar na textura perfeita de colher." }
    ],
    botSteps: [
      {
        bot: (n) => `Calor pede açaí! 😍 Bem-vindo ao Cardápio Oficial do *${n}*. Qual tamanho você vai encarar hoje?`,
        opts: [
          { label: "🏆 Copo 500ml Queridinho (R$ 31,90)", next: 1, s: "Copo 500ml (R$ 31,90)" },
          { label: "💑 Combo Casal 2x300ml (R$ 38,90)", next: 1, s: "Combo Casal (R$ 38,90)" },
          { label: "👨‍👩‍👧 Combo Família (R$ 74,90)", next: 1, s: "Combo Família (R$ 74,90)" }
        ]
      },
      {
        bot: () => "Quer deixar insano com uma camada extra de Creme de Avelã + Morango (+R$ 7,00)?",
        opts: [
          { label: "🍫 Sim! Capricha no Creme de Avelã (+R$ 7)", next: 2, u: "Turbinado c/ Avelã" },
          { label: "Apenas os complementos grátis", next: 2, u: "Tradicional (Banana/Leite em Pó/Granola)" }
        ]
      },
      {
        bot: () => "Vai ser para entrega expressa ou retirada rápida na loja?",
        opts: [
          { label: "🛵 Entrega Expressa (Pix)", next: 3, t: "Delivery Express • Pix" },
          { label: "🏪 Vou retirar na loja", next: 3, t: "Retirada Balcão" }
        ]
      },
      {
        bot: (n, st) => `Pedido na balança! 🍧 *${st.s}* (${st.u} • *${st.t}*) enviado direto pro balcão do *${n}* sem taxa de aplicativo!`,
        opts: [{ label: "🔄 Montar outro copo", next: 0 }]
      }
    ]
  },

  clinica: {
    label: "🦷 Clínica Odontológica & Estética",
    shortLabel: "🦷 Clínica & Odonto",
    accent: "hsl(178, 72%, 28%)",
    accentSoft: "hsl(178, 52%, 93%)",
    defaultName: "Clínica Sorriso & Saúde",
    defaultPromo: "✅ Agenda da semana aberta: Check-up Preventivo Digital com condição especial!",
    pain: "pagar clique caro no Google/Instagram e o paciente desistir porque a recepção demorou 20 min pra responder",
    actionVerb: "Pré-Agendar",
    cartTitle: "Avaliação Selecionada",
    modeType: "booking",
    subtitle: "Atendimento humanizado, equipamentos modernos e agendamento imediato pelo celular com confirmação rápida da nossa equipe.",
    hours: "Seg a Sex • 08h30 às 19h | Sáb até 13h",
    rating: "5.0 (214 pacientes atendidos)",
    categories: ["Preventivo & Estética", "Reabilitação", "Harmonização"],
    services: [
      { id: "c1", cat: "Preventivo & Estética", name: "Avaliação Completa + Câmera Intraoral HD", desc: "Diagnóstico detalhado sem dor com plano de tratamento transparente", duration: "40 min", price: 90, badge: "Agenda aberta" },
      { id: "c2", cat: "Preventivo & Estética", name: "Limpeza Ultrassônica + Profilaxia Completa", desc: "Remoção de tártaro, jato de bicarbonato e polimento dental", duration: "50 min", price: 180, badge: "Mais procurado" },
      { id: "c3", cat: "Preventivo & Estética", name: "Clareamento Dental Combinado (Laser + Caseiro)", desc: "Sorriso até 4 tons mais claro com acompanhamento antissensibilidade", duration: "Sessão 1h", price: 590, badge: "Até 10x" },
      { id: "c4", cat: "Reabilitação", name: "Avaliação para Implantes ou Lentes em Resina", desc: "Planejamento digital do sorriso com especialista em reabilitação", duration: "45 min", price: 120, badge: "Especialista" },
      { id: "c5", cat: "Harmonização", name: "Aplicação de Toxina Botulínica / Estética Facial", desc: "Prevenção de linhas de expressão e alívio de bruxismo / apertamento", duration: "45 min", price: 690, badge: "" },
      { id: "c6", cat: "Reabilitação", name: "Atendimento de Urgência (Dor / Quebra)", desc: "Encaixe prioritário no mesmo dia para alívio imediato", duration: "Imediato", price: 150, badge: "Plantão hoje" }
    ],
    addons: [
      { id: "ac1", name: "Prioridade Horário Pós-18h ou Sábado", price: 0 },
      { id: "ac2", name: "Solicitar Guia p/ Reembolso de Convênio", price: 0 }
    ],
    reviews: [
      { author: "Patrícia G.", text: "Consegui encaixe no mesmo dia pelo atendimento digital. Consultório impecável e mão super leve!" },
      { author: "Eduardo V.", text: "Transparência total do início ao fim, sem surpresas e atendimento pontual." }
    ],
    faqs: [
      { q: "Atendem convênios ou emitem nota para reembolso?", a: "Trabalhamos no particular com parcelamento facilitado em até 12x e emitimos toda a documentação fiscal para reembolso no seu plano." },
      { q: "Tem encaixe para urgência / dor de dente hoje?", a: "Sim! Reservamos horários diários exclusivos para urgências odontológicas." }
    ],
    botSteps: [
      {
        bot: (n) => `Olá! Seja muito bem-vindo(a) à recepção digital da *${n}* ✨ Como podemos cuidar de você hoje?`,
        opts: [
          { label: "🦷 Check-up + Limpeza Completa", next: 1, s: "Check-up + Limpeza" },
          { label: "✨ Clareamento / Estética do Sorriso", next: 1, s: "Clareamento / Estética" },
          { label: "🚨 Urgência (Dor ou Dente Quebrado)", next: 1, s: "Encaixe de Urgência Hoje" }
        ]
      },
      {
        bot: () => "Será a sua primeira vez aqui conosco na clínica?",
        opts: [
          { label: "Sim, primeira consulta", next: 2, u: "1ª Consulta" },
          { label: "Já sou paciente da clínica", next: 2, u: "Paciente Retorno" }
        ]
      },
      {
        bot: () => "Qual período facilita mais a sua rotina para separarmos um horário?",
        opts: [
          { label: "Manhã (08h30 às 12h)", next: 3, t: "Manhã" },
          { label: "Tarde / Pós-expediente", next: 3, t: "Tarde / Fim do dia" }
        ]
      },
      {
        bot: (n, st) => `Ficha de triagem pronta! ✅ Nossa secretária da *${n}* já recebe *${st.s}* (${st.u} • *${st.t}*) no WhatsApp para confirmar seu horário exato!`,
        opts: [{ label: "🔄 Testar novamente", next: 0 }]
      }
    ]
  },

  assistencia: {
    label: "📱 Assistência Técnica Celulares & PC",
    shortLabel: "📱 Assistência Tech",
    accent: "hsl(214, 78%, 38%)",
    accentSoft: "hsl(214, 70%, 94%)",
    defaultName: "TechCell Express SP",
    defaultPromo: "🛡️ Troca de tela hoje ganha Película 3D de Vidro Temperado aplicada na hora!",
    pain: "parar reparo delicado de placa na bancada toda hora pra cotar preço de tela repetida no WhatsApp",
    actionVerb: "Cotar Reparo",
    cartTitle: "Seu Pré-Orçamento",
    modeType: "order",
    subtitle: "Conserto rápido de iPhone, Samsung, Xiaomi, Motorola e Notebooks no mesmo dia, com peças selecionadas, nota e garantia de 90 dias.",
    hours: "Seg a Sáb • 09h às 19h",
    rating: "4.9 (410 aparelhos recuperados)",
    categories: ["Telas & Baterias", "Conector & Placa", "Notebooks & Acessórios"],
    services: [
      { id: "t1", cat: "Telas & Baterias", name: "Troca de Tela Premium / OLED (Apple & Android)", desc: "Cores vivas, brilho original e touch 100% preciso — pronto em 45 min", duration: "45 min", price: 240, badge: "Garantia 90d" },
      { id: "t2", cat: "Telas & Baterias", name: "Troca de Bateria Alta Capacidade Saúde 100%", desc: "Recupere a autonomia do seu aparelho sem desligamentos repentinos", duration: "40 min", price: 160, badge: "No mesmo dia" },
      { id: "t3", cat: "Conector & Placa", name: "Reparo de Conector de Carga / Microfone", desc: "Seu celular parou de carregar ou está com mau contato? Resolvemos rápido", duration: "1h00", price: 120, badge: "" },
      { id: "t4", cat: "Conector & Placa", name: "Banho Químico / Desoxidação (Caiu na Água)", desc: "Limpeza ultrassônica de placa e recuperação de componentes em curto", duration: "Avaliação rápida", price: 150, badge: "Urgente" },
      { id: "t5", cat: "Notebooks & Acessórios", name: "Upgrade SSD 480GB + Formatação Windows/Linux", desc: "Deixe seu notebook até 10x mais rápido preservando todos os seus arquivos", duration: "2h30", price: 320, badge: "Turbo PC" },
      { id: "t6", cat: "Notebooks & Acessórios", name: "Kit Proteção Total (Película Cerâmica/3D + Capa)", desc: "Aplicação sem bolhas + capa anti-impacto transparente ou silicone", duration: "10 min", price: 55, badge: "" }
    ],
    addons: [
      { id: "at1", name: "Coleta & Entrega via Motoboy Seguro", price: 25 },
      { id: "at2", name: "Limpeza Higiênica + Saídas de Áudio", price: 20 },
      { id: "at3", name: "Cabo Turbo Homologado 20W", price: 45 }
    ],
    reviews: [
      { author: "Ricardo K.", text: "Quebrei a tela do iPhone cedo, mandei pelo link, buscaram no meu trabalho e devolveram novo antes do almoço!" },
      { author: "Vanessa D.", text: "Honestidade rara! Achei que tinha queimado a placa e era só limpeza e troca do conector." }
    ],
    faqs: [
      { q: "Perco minhas fotos e conversas na troca de tela ou bateria?", a: "Não! Na troca de tela, bateria ou conector seus dados ficam 100% intactos." },
      { q: "Qual o prazo de garantia dos reparos?", a: "Todos os reparos acompanham Ordem de Serviço e garantia total de 90 dias na peça trocada." }
    ],
    botSteps: [
      {
        bot: (n) => `Fala! Bem-vindo ao Orçamento Rápido da *${n}* 📱 Qual problema aconteceu com seu aparelho?`,
        opts: [
          { label: "📱 Tela Quebrada / Listras", next: 1, s: "Troca de Tela" },
          { label: "🔋 Bateria Viciada / Não Carrega", next: 1, s: "Bateria / Conector" },
          { label: "💻 Notebook Lento / Formatação", next: 1, s: "Manutenção Notebook" }
        ]
      },
      {
        bot: () => "Qual a marca principal do equipamento pra agilizarmos a consulta de estoque?",
        opts: [
          { label: "Apple (iPhone / iPad)", next: 2, u: "Linha Apple" },
          { label: "Samsung / Motorola / Xiaomi", next: 2, u: "Linha Android" },
          { label: "Notebook / PC Desktop", next: 2, u: "Notebook / PC" }
        ]
      },
      {
        bot: () => "Você prefere trazer na bancada ou usar nosso Delivery Busca & Entrega?",
        opts: [
          { label: "🏪 Levar na loja hoje (Película Grátis)", next: 3, t: "Presencial Hoje" },
          { label: "🛵 Quero Busca & Entrega no meu endereço", next: 3, t: "Coleta Delivery" }
        ]
      },
      {
        bot: (n, st) => `Pré-orçamento encaminhado! 🔧 O técnico da *${n}* já recebe *${st.s}* (${st.u} • *${st.t}*) só pra você informar o modelo exato e fechar!`,
        opts: [{ label: "🔄 Cotar outro aparelho", next: 0 }]
      }
    ]
  },

  oficina: {
    label: "🔧 Oficina Mecânica & Estética Automotiva",
    shortLabel: "🔧 Oficina & Auto",
    accent: "hsl(198, 76%, 28%)",
    accentSoft: "hsl(198, 55%, 93%)",
    defaultName: "AutoCenter & Estética Prime",
    defaultPromo: "🚗 Agende Revisão ou Lavagem Detalhada pelo site e ganhe Check-up de 25 Itens grátis!",
    pain: "ficar com a mão suja de graxa tentando responder 15 orçamentos atrasados no celular",
    actionVerb: "Agendar Box",
    cartTitle: "Serviços do Veículo",
    modeType: "booking",
    subtitle: "Mecânica de confiança com diagnóstico computadorizado, vídeos transparentes pelo WhatsApp e entrega no prazo combinado.",
    hours: "Seg a Sex • 08h às 18h | Sáb 08h às 13h",
    rating: "4.9 (289 motoristas clientes)",
    categories: ["Revisão & Mecânica", "Estética & Lavagem", "Pneus & Freios"],
    services: [
      { id: "o1", cat: "Revisão & Mecânica", name: "Troca de Óleo Sintético + Filtro + Check-up", desc: "Óleo 100% sintético nas especificações da montadora + inspeção de fluidos", duration: "45 min", price: 249, badge: "Rápido" },
      { id: "o2", cat: "Revisão & Mecânica", name: "Diagnóstico Eletrônico Scanner + Revisão Preventiva", desc: "Leitura completa de injeção, sensores, bateria, correias e arrefecimento", duration: "1h30", price: 180, badge: "Mais pedido" },
      { id: "o3", cat: "Pneus & Freios", name: "Alinhamento 3D + 4 Balanceamentos", desc: "Direção firme, economia de combustível e desgaste uniforme dos pneus", duration: "50 min", price: 130, badge: "" },
      { id: "o4", cat: "Pneus & Freios", name: "Revisão de Freios (Troca de Pastilhas Dianteiras)", desc: "Mão de obra + limpeza técnica do sistema e teste de fluído DOT4", duration: "1h15", price: 220, badge: "Segurança" },
      { id: "o5", cat: "Estética & Lavagem", name: "Lavagem Técnica Detalhada + Cera de Carnaúba", desc: "Espuma snow foam, pincelamento de cantos, caixa de rodas e proteção brilho", duration: "1h30", price: 95, badge: "Brilho VIP" },
      { id: "o6", cat: "Estética & Lavagem", name: "Higienização Interna de Bancos + Ozônio Ar-Condicionado", desc: "Elimina manchas, ácaros, fungos e odores deixando cheiro de carro zero", duration: "3h00", price: 280, badge: "" }
    ],
    addons: [
      { id: "ao1", name: "Troca do Filtro de Cabine + Higienização Ar", price: 65 },
      { id: "ao2", name: "Cristalização de Para-brisa (Chuva Ácida)", price: 70 },
      { id: "ao3", name: "Serviço Leva e Traz no Bairro", price: 30 }
    ],
    reviews: [
      { author: "Marcelo A.", text: "Mandaram vídeo de cada peça no meu WhatsApp antes de mexer. Oficina limpa e honesta!" },
      { author: "Renata C.", text: "Agendei a troca de óleo + lavagem pelo site e me entregaram no horário cravado." }
    ],
    faqs: [
      { q: "Vocês enviam orçamento antes de executar qualquer troca?", a: "Sempre! Fazemos o diagnóstico, mandamos foto/vídeo no seu WhatsApp e só executamos o que você aprovar." },
      { q: "Parcelam revisão no cartão?", a: "Sim! Parcelamos peças e mão de obra em até 6x sem juros ou desconto especial à vista no Pix." }
    ],
    botSteps: [
      {
        bot: (n) => `Fala, motorista! Tudo certo? Autoatendimento da *${n}* 🚗 Do que o seu carro precisa hoje?`,
        opts: [
          { label: "🔧 Revisão / Troca de Óleo", next: 1, s: "Revisão / Óleo" },
          { label: "🛞 Freios, Suspensão ou Alinhamento", next: 1, s: "Freios / Alinhamento" },
          { label: "✨ Lavagem Detalhada / Estética", next: 1, s: "Estética Automotiva" }
        ]
      },
      {
        bot: () => "Qual o porte do veículo para separarmos o box correto?",
        opts: [
          { label: "Hatch / Sedan Compacto", next: 2, u: "Passeio Hatch/Sedan" },
          { label: "SUV / Caminhonete / Utilitário", next: 2, u: "SUV / Utilitário" }
        ]
      },
      {
        bot: () => "Quando pretende encostar o carro aqui com a gente?",
        opts: [
          { label: "Hoje ainda", next: 3, t: "Hoje" },
          { label: "Amanhã cedo (08h)", next: 3, t: "Amanhã às 08h" },
          { label: "Neste Sábado", next: 3, t: "Sábado" }
        ]
      },
      {
        bot: (n, st) => `Box pré-reservado! ✅ O chefe de oficina da *${n}* já recebe *${st.s}* (${st.u} • *${st.t}*) direto no WhatsApp!`,
        opts: [{ label: "🔄 Simular outro serviço", next: 0 }]
      }
    ]
  },

  petshop: {
    label: "🐶 Pet Shop, Banho & Tosa e Veterinária",
    shortLabel: "🐶 Pet Shop",
    accent: "hsl(168, 72%, 28%)",
    accentSoft: "hsl(168, 55%, 93%)",
    defaultName: "Amigo Fiel Pet Care",
    defaultPromo: "🐾 1º Banho agendado pelo site ganha Hidratação de Pelagem + Bandana exclusiva!",
    pain: "demorar pra responder tutor no WhatsApp enquanto está secando pet no banho e tosa",
    actionVerb: "Agendar Pet",
    cartTitle: "Cuidados do Seu Pet",
    modeType: "booking",
    subtitle: "Carinho, toalhas individualizadas, produtos hipoalergênicos e agendamento sem estresse para o seu melhor amigo.",
    hours: "Seg a Sáb • 08h30 às 18h30",
    rating: "5.0 (340 pets atendidos)",
    categories: ["Banho & Tosa", "Clube Mensal", "Veterinário & Vacinas"],
    services: [
      { id: "p1", cat: "Banho & Tosa", name: "Banho Carinho + Tosa Higiênica Completa", desc: "Shampoo neutro premium, corte de unhas, limpeza de ouvidos e perfume suave", duration: "1h15", price: 65, badge: "Mais pedido" },
      { id: "p2", cat: "Banho & Tosa", name: "Banho + Tosa na Tesoura / Bebê", desc: "Modelagem artesanal da pelagem respeitando o padrão da raça sem estresse", duration: "1h45", price: 110, badge: "Especialista" },
      { id: "p3", cat: "Clube Mensal", name: "Pacote Mensal (4 Banhos + 1 Tosa Higiênica)", desc: "Seu pet cheiroso toda semana com horário fixo garantido e economia real", duration: "1x por semana", price: 210, badge: "Economia 20%" },
      { id: "p4", cat: "Veterinário & Vacinas", name: "Consulta Clínica Veterinária Preventiva", desc: "Avaliação completa de peso, pele, ouvidos, coração e protocolo de vermífugo", duration: "40 min", price: 120, badge: "" },
      { id: "p5", cat: "Veterinário & Vacinas", name: "Aplicação de Vacina Importada (V10 / Antirrábica)", desc: "Vacinas éticas refrigeradas com rigor e carimbo em carteira oficial", duration: "20 min", price: 95, badge: "Importada" },
      { id: "p6", cat: "Banho & Tosa", name: "Desembolo + Hidratação de Argan / Aveia", desc: "Recupera pelos ressecados deixando maciez de pelúcia sem puxões", duration: "40 min", price: 45, badge: "" }
    ],
    addons: [
      { id: "ap1", name: "Táxi Pet Busca & Entrega Segura", price: 20 },
      { id: "ap2", name: "Escovação Dental Pet", price: 15 },
      { id: "ap3", name: "Petisco Natural Artesanal", price: 12 }
    ],
    reviews: [
      { author: "Fernanda B.", text: "Minha shih-tzu volta abanando o rabinho e cheirosa por dias! Adorei agendar pelo link." },
      { author: "André M.", text: "O Táxi Pet pontual salvou minha correria de home office." }
    ],
    faqs: [
      { q: "Posso acompanhar o banho ou receber foto do meu pet?", a: "Claro! Nosso espaço tem visor transparente e mandamos fotinho dele pronto no seu WhatsApp!" },
      { q: "Atendem cães de porte médio/grande e gatos?", a: "Sim! Ajustamos o tempo de agenda exclusivo para cada porte para zero estresse." }
    ],
    botSteps: [
      {
        bot: (n) => `Au-lá! 🐾 Bem-vindo ao agendamento rápido do *${n}*! O que vamos agendar para o seu pet hoje?`,
        opts: [
          { label: "🛁 Banho + Tosa Higiênica (R$ 65)", next: 1, s: "Banho + Tosa Higiênica" },
          { label: "✂️ Tosa na Tesoura (R$ 110)", next: 1, s: "Banho + Tosa Tesoura" },
          { label: "🩺 Consulta Veterinária / Vacina", next: 1, s: "Veterinário / Vacina" }
        ]
      },
      {
        bot: () => "Qual o porte do seu pet e precisa do nosso Táxi Pet?",
        opts: [
          { label: "Porte Pequeno • Eu levo na loja", next: 2, u: "Porte Pequeno (Sem Táxi)" },
          { label: "Preciso de Táxi Pet Busca & Entrega", next: 2, u: "Com Táxi Pet" },
          { label: "Porte Médio / Grande", next: 2, u: "Porte Médio/Grande" }
        ]
      },
      {
        bot: () => "Qual dia fica melhor para recebermos ele?",
        opts: [
          { label: "Hoje / Amanhã", next: 3, t: "Hoje ou Amanhã" },
          { label: "Sexta ou Sábado", next: 3, t: "Sexta / Sábado" }
        ]
      },
      {
        bot: (n, st) => `Vaga pré-reservada! 🐶 A equipe do *${n}* já recebe *${st.s}* (${st.u} • *${st.t}*) no WhatsApp!`,
        opts: [{ label: "🔄 Agendar outro pet", next: 0 }]
      }
    ]
  },

  fitness: {
    label: "💪 Studio Funcional, Pilates & Personal",
    shortLabel: "💪 Fitness & Pilates",
    accent: "hsl(148, 72%, 27%)",
    accentSoft: "hsl(148, 52%, 92%)",
    defaultName: "Studio Movimento & Saúde",
    defaultPromo: "⚡ Agende hoje sua Aula Experimental Gratuita com avaliação postural inclusa!",
    pain: "deixar aluno interessado esfriar no WhatsApp enquanto você está dando aula no horário de pico",
    actionVerb: "Garantir Vaga",
    cartTitle: "Sua Matrícula / Aula",
    modeType: "booking",
    subtitle: "Turmas reduzidas com acompanhamento de verdade, sem academia lotada. Agende sua aula experimental em 3 cliques!",
    hours: "Seg a Sex • 06h às 21h | Sáb 08h às 12h",
    rating: "5.0 (176 alunos ativos)",
    categories: ["Planos & Experimental", "Pilates & Postura", "Personal VIP"],
    services: [
      { id: "f1", cat: "Planos & Experimental", name: "Aula Experimental + Avaliação Física", desc: "Conheça nossa metodologia na prática sem compromisso antes de fechar plano", duration: "50 min", price: 0, badge: "Grátis Hoje" },
      { id: "f2", cat: "Planos & Experimental", name: "Treinamento Funcional Dinâmico (3x/semana)", desc: "Emagrecimento, condicionamento e definição em turmas de até 8 alunos", duration: "Mensal", price: 229, badge: "Mais escolhido" },
      { id: "f3", cat: "Pilates & Postura", name: "Pilates em Aparelhos Completo (2x/semana)", desc: "Fortalecimento de core, alívio de dores nas costas e flexibilidade guiada", duration: "Mensal", price: 289, badge: "Saúde Coluna" },
      { id: "f4", cat: "Planos & Experimental", name: "Passaporte Livre Trimestral (Funcional)", desc: "Treine todos os dias com desconto especial na renovação trimestral", duration: "Valor mensal", price: 189, badge: "Melhor custo" },
      { id: "f5", cat: "Personal VIP", name: "Personal Trainer Individual / Dupla", desc: "Periodização 100% exclusiva focada em hipertrofia, corrida ou reabilitação", duration: "Pacote 8 aulas", price: 640, badge: "Exclusivo" },
      { id: "f6", cat: "Pilates & Postura", name: "Bioimpedância Digital + Protocolo de Metas", desc: "Medição precisa de % de gordura, massa magra e idade metabólica", duration: "30 min", price: 80, badge: "" }
    ],
    addons: [
      { id: "af1", name: "Incluir Bioimpedância Completa no 1º dia", price: 49 },
      { id: "af2", name: "Treino em Dupla (Traga cônjuge/amigo c/ 15% OFF)", price: 0 }
    ],
    reviews: [
      { author: "Tatiane S.", text: "Minhas dores na lombar sumiram no 1º mês de Pilates! Professores super atenciosos." },
      { author: "Bruno H.", text: "Marquei a aula experimental pelo site em 1 minuto e já fechei o trimestral no mesmo dia." }
    ],
    faqs: [
      { q: "Nunca treinei antes, consigo acompanhar as aulas?", a: "Com certeza! Como as turmas são reduzidas, adaptamos cada exercício ao seu nível e ritmo atual." },
      { q: "Aceitam TotalPass, Gympass/Wellhub ou Pix?", a: "Consulte categorias elegíveis no WhatsApp ou aproveite desconto exclusivo nos planos diretos no Pix/recorrência!" }
    ],
    botSteps: [
      {
        bot: (n) => `Bora cuidar da saúde! 💪 Bem-vindo(a) ao *${n}*. Qual é o seu principal objetivo hoje?`,
        opts: [
          { label: "🔥 Emagrecimento & Condicionamento", next: 1, s: "Funcional / Emagrecimento" },
          { label: "🧘 Pilates / Aliviar Dores na Coluna", next: 1, s: "Pilates em Aparelhos" },
          { label: "🎯 Ganho de Massa / Personal VIP", next: 1, s: "Hipertrofia / Personal" }
        ]
      },
      {
        bot: () => "Quer começar agendando sua Aula Experimental Gratuita esta semana?",
        opts: [
          { label: "⚡ Sim! Quero a Experimental Grátis", next: 2, u: "Aula Experimental Grátis" },
          { label: "Já quero ver valores para começar direto", next: 2, u: "Matrícula Direta" }
        ]
      },
      {
        bot: () => "Qual horário encaixa melhor na sua rotina?",
        opts: [
          { label: "Manhã (06h às 10h)", next: 3, t: "Manhã" },
          { label: "Noite (18h às 21h)", next: 3, t: "Noite" }
        ]
      },
      {
        bot: (n, st) => `Excelente passo! 🚀 Nossa coordenação do *${n}* já recebe *${st.s}* (${st.u} • *${st.t}*) no WhatsApp para reservar sua vaga!`,
        opts: [{ label: "🔄 Recomeçar", next: 0 }]
      }
    ]
  },

  advocacia: {
    label: "⚖️ Advocacia, Contabilidade & Consultoria",
    shortLabel: "⚖️ Jurídico & Contábil",
    accent: "hsl(218, 52%, 26%)",
    accentSoft: "hsl(218, 40%, 93%)",
    defaultName: "Andrade & Associados Consultoria",
    defaultPromo: "📋 Triagem digital confidencial com retorno prioritário de especialista no mesmo dia!",
    pain: "receber mensagens confusas no WhatsApp sem saber qual é a área do caso antes da reunião",
    actionVerb: "Solicitar Análise",
    cartTitle: "Triagem de Atendimento",
    modeType: "booking",
    subtitle: "Orientação jurídica e empresarial clara, sigilosa e ágil — atendimento presencial em São Paulo ou por videoconferência para todo o Brasil.",
    hours: "Seg a Sex • 09h às 18h30",
    rating: "5.0 (Atendimento 5 Estrelas)",
    categories: ["Pessoas Físicas", "Empresas & MEI", "Imóveis & Contratos"],
    services: [
      { id: "j1", cat: "Pessoas Físicas", name: "Análise Trabalhista & Cálculos de Rescisão", desc: "Verificação de verbas rescisórias, horas extras, vínculo sem registro e FGTS", duration: "Online / Presencial", price: 0, badge: "Triagem Inicial" },
      { id: "j2", cat: "Pessoas Físicas", name: "Direito do Consumidor, Aéreo & Bancário", desc: "Negativação indevida, golpes bancários/Pix, planos de saúde e voos cancelados", duration: "Resposta no dia", price: 0, badge: "Alta demanda" },
      { id: "j3", cat: "Pessoas Físicas", name: "Direito de Família, Divórcio & Inventário", desc: "Soluções extrajudiciais rápidas em cartório, pensão e guarda compartilhada", duration: "Sigilo absoluto", price: 0, badge: "" },
      { id: "j4", cat: "Empresas & MEI", name: "Abertura / Regularização de CNPJ e MEI", desc: "Enquadramento no Simples Nacional pagando o menor imposto dentro da lei", duration: "Em até 48h", price: 250, badge: "Empresarial" },
      { id: "j5", cat: "Empresas & MEI", name: "Assessoria Contábil / Jurídica Mensal PME", desc: "Folha, fiscal e blindagem contratual para comércios e prestadores de serviço", duration: "Mensal", price: 350, badge: "" },
      { id: "j6", cat: "Imóveis & Contratos", name: "Elaboração / Revisão de Contratos & Locação", desc: "Segurança jurídica na compra, venda ou aluguel de imóveis e sociedades", duration: "48h", price: 290, badge: "" }
    ],
    addons: [
      { id: "aj1", name: "Atendimento por Vídeo (Sem sair de casa)", price: 0 },
      { id: "aj2", name: "Tenho Prazo / Intimação Urgente", price: 0 }
    ],
    reviews: [
      { author: "Roberto C.", text: "Explicaram meu caso sem juridiquês complicado e resolveram tudo digitalmente com muita rapidez." },
      { author: "Cláudia M.", text: "Regularizaram toda a documentação da minha loja em dois dias. Recomendo demais!" }
    ],
    faqs: [
      { q: "Preciso ir até o escritório ou posso resolver pelo celular?", a: "Você escolhe! Fazemos reuniões presenciais com hora marcada ou 100% digitais com assinatura eletrônica válida." },
      { q: "Meus dados enviados na triagem têm sigilo?", a: "Sim! Todo contato é protegido por sigilo profissional estrito desde a primeira mensagem." }
    ],
    botSteps: [
      {
        bot: (n) => `Olá! Bem-vindo(a) à triagem prioritária de *${n}* ⚖️ Qual assunto podemos analisar para você hoje?`,
        opts: [
          { label: "💼 Trabalhista / Direitos na Empresa", next: 1, s: "Área Trabalhista" },
          { label: "🛡️ Consumidor / Golpe Pix / Banco", next: 1, s: "Consumidor / Bancário" },
          { label: "🏢 Empresa / CNPJ / Família / Imóveis", next: 1, s: "Empresarial / Cível" }
        ]
      },
      {
        bot: () => "Há algum prazo correndo ou urgência imediata no seu caso?",
        opts: [
          { label: "🚨 Sim, preciso de análise urgente hoje", next: 2, u: "Prioridade Urgente" },
          { label: "Quero orientação preventiva / planejada", next: 2, u: "Análise Preventiva" }
        ]
      },
      {
        bot: () => "Como você prefere ser atendido pelo especialista?",
        opts: [
          { label: "📱 WhatsApp / Videoconferência", next: 3, t: "Atendimento Online" },
          { label: "🏢 Reunião Presencial no Escritório", next: 3, t: "Reunião Presencial" }
        ]
      },
      {
        bot: (n, st) => `Triagem registrada com sigilo! ✅ O especialista de *${n}* recebe *${st.s}* (${st.u} • *${st.t}*) direto no WhatsApp!`,
        opts: [{ label: "🔄 Nova consulta", next: 0 }]
      }
    ]
  }
};
