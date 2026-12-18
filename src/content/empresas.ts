/**
 * Conteúdo da LP "Mosaico para empresas" (fonte: Doc 06 v1.1, seção 5).
 * Regras: sem preços, sem cases, métricas ou depoimentos não autorizados.
 * Interfaces e números das telas são ILUSTRATIVOS e sinalizados como tal na página.
 */
export const hero = {
  kicker: "Mosaico · Marketing, vendas e inteligência artificial",
  title: "Conquiste novas oportunidades sem depender exclusivamente de anúncios pagos.",
  lead: "Alcance diretamente o perfil de cliente que sua empresa deseja conquistar com prospecção ativa ultranichada no LinkedIn, Instagram e WhatsApp, integrada ao CRM, à inteligência artificial e à mídia paga quando fizer sentido. Diversifique a aquisição e aproveite melhor seu investimento comercial.",
  offer: ["Diagnóstico comercial + demonstração", "Online, com a equipe Mosaico", "Para empresas com venda consultiva e equipe comercial ativa"],
  cta: "Solicitar diagnóstico comercial",
  micro: "Descubra quais soluções fazem sentido para seu negócio.",
  secondary: "Ver como funciona",
};

export const strip = [
  ["Prospecção ativa", "Direto no perfil de cliente que você quer"],
  ["Agentes de IA", "Atendimento e qualificação com encaminhamento humano"],
  ["CRM & Automação", "Pipeline e follow-up organizados"],
  ["Serviço gerenciado", "A Mosaico implementa, testa e acompanha"],
] as const;

export const teamSizes = ["Só eu", "2–5", "6–15", "16+"] as const;
export const challenges = ["Gerar leads", "Atender", "Converter", "Organizar pipeline"] as const;

export const pains = [
  { t: "Oportunidades perdidas por demora", d: "O contato chega, mas a resposta demora e o interesse esfria.", icon: "hourglass", desafio: "Atender" },
  { t: "Follow-up que não acontece", d: "Propostas e conversas ficam sem retorno depois do primeiro contato.", icon: "redo", desafio: "Converter" },
  { t: "Pipeline desorganizado", d: "Contatos espalhados entre planilhas, conversas e a memória do vendedor.", icon: "database", desafio: "Organizar pipeline" },
  { t: "Pouca visibilidade das vendas", d: "Difícil saber quantas oportunidades existem, em que etapa e de onde vieram.", icon: "eye", desafio: "Organizar pipeline" },
  { t: "Dependência de indicações", d: "Quando as indicações diminuem, a agenda comercial esvazia.", icon: "users", desafio: "Gerar leads" },
  { t: "Anúncios que não viram vendas", d: "A verba gera contatos, mas poucos têm o perfil que você procura.", icon: "trend", desafio: "Gerar leads" },
] as const;

export const chaosChips = [
  { t: "Lead do anúncio sem resposta", d: "Chegou há 2 dias", warn: true, stage: "Atendimento imediato", pos: [4, 4, -6] },
  { t: "“Alguém retornou esse contato?”", d: "Grupo da equipe", warn: true, stage: "Responsável definido", pos: [52, 0, 4] },
  { t: "Planilha de contatos", d: "Desatualizada há 3 semanas", warn: true, stage: "CRM", pos: [20, 30, 3] },
  { t: "Follow-up esquecido", d: "Proposta sem retorno", warn: true, stage: "Follow-up automático", pos: [62, 34, -3] },
  { t: "Mensagem às 22h", d: "Ninguém respondeu", warn: false, stage: "Agente de IA", pos: [0, 58, 5] },
  { t: "De onde veio esse cliente?", d: "Origem não registrada", warn: false, stage: "Origem registrada", pos: [44, 62, -4] },
  { t: "Indicação anotada no caderno", d: "Do vendedor", warn: true, stage: "Pipeline", pos: [10, 82, 2] },
  { t: "Mais verba em anúncios", d: "Contatos pouco aderentes", warn: true, stage: "Aquisição multicanal", pos: [58, 84, -5] },
] as const;

export const sources = [
  { t: "Prospecção ativa", d: "LinkedIn, Instagram e WhatsApp. Incluída no pacote que a contempla, sem verba de anúncios.", icon: "target", main: true },
  { t: "Mídia paga", d: "Quando fizer sentido para a estratégia, com orçamento próprio.", icon: "megaphone", main: false },
  { t: "Indicações", d: "Registradas e acompanhadas, em vez de anotadas à parte.", icon: "users", main: false },
  { t: "Site e inbound", d: "Contatos que chegam sozinhos, atendidos sem demora.", icon: "search", main: false },
] as const;

export const destinations = [
  { t: "CRM único", d: "Origem, etapa, responsável e próxima ação de cada contato", icon: "database" },
  { t: "Agente de IA", d: "Atendimento e qualificação sem demora", icon: "bot" },
  { t: "Seu time comercial", d: "Conversas com quem tem o perfil certo", icon: "users" },
] as const;

export const solutions = [
  { t: "Prospecção Inteligente", k: "Prospecção", icon: "target",
    d: "Defina o perfil de cliente ideal por segmento, cargo, localização e porte. Identificamos potenciais clientes e organizamos abordagens personalizadas no LinkedIn, Instagram e WhatsApp, conforme autorização e regras dos canais.",
    items: ["Perfil de cliente ideal definido com você", "Lista de potenciais clientes", "Abordagens personalizadas por canal", "Não exige verba de anúncios para funcionar"] },
  { t: "Agentes de IA", k: "Atendimento", icon: "bot",
    d: "Configure atendimento, qualificação, agendamento e encaminhamento humano. Cada contato recebe resposta e segue para a pessoa certa da sua equipe.",
    items: ["Atendimento e respostas iniciais", "Qualificação com as suas perguntas", "Agendamento de reuniões", "Encaminhamento para uma pessoa da equipe"] },
  { t: "CRM & Automação", k: "Organização", icon: "database",
    d: "Centralize oportunidades, distribua leads, automatize follow-up e acompanhe indicadores. O pipeline deixa de depender de planilhas e da memória do vendedor.",
    items: ["Oportunidades em um só lugar", "Distribuição de leads", "Follow-up automatizado", "Indicadores por etapa e por canal"] },
] as const;

export const controls = [
  ["Canais autorizados", "Abordagens dentro das regras de cada plataforma."],
  ["Opt-out respeitado", "Quem não quer contato não é procurado de novo."],
  ["Base legal (LGPD)", "Contatos tratados com fundamento legal definido."],
  ["Sem disparo em massa", "Abordagem personalizada, nunca indiscriminada."],
] as const;

export const compareWith = ["Reuniões qualificadas por canal", "Conversão em cada etapa", "Custo de aquisição (CAC) por canal", "Receita gerada por origem"];

export const implementation = [
  { t: "Diagnóstico", d: "Entendemos ticket, origem e volume de leads, tempo de resposta, conversão, equipe, ferramentas e canais autorizados.", who: "Mosaico + empresa" },
  { t: "Implementação", d: "Configuramos o perfil de cliente ideal, agentes, CRM, automações e integrações autorizadas.", who: "Mosaico" },
  { t: "Testes", d: "Validamos abordagens, conversas do agente e regras do CRM antes de ativar.", who: "Mosaico + empresa" },
  { t: "Ativação", d: "As soluções entram em operação e a sua equipe é orientada no novo fluxo.", who: "Mosaico + empresa" },
  { t: "Suporte guiado", d: "Acompanhamos os resultados, fazemos ajustes e evoluímos a operação.", who: "Mosaico" },
];

export const contracting = ["Setup na assinatura", "Mensalidade a partir da ativação", "Soluções individuais ou integradas", "Escopo, prazo e investimento sob proposta, após o diagnóstico"];

export const takeaways = [
  { t: "Raio-x comercial", d: "Ticket médio, origem e volume de leads, tempo de resposta, conversão, vendedores, ferramentas e canais, em um só retrato.", wide: true, kind: "rows" },
  { t: "Gargalos priorizados", d: "Onde as oportunidades mais se perdem hoje e o que atacar primeiro.", wide: true, kind: "rank" },
  { t: "Perfil de cliente ideal", d: "Segmento, cargo, localização e porte de quem você quer conquistar.", wide: false, kind: "" },
  { t: "Soluções recomendadas", d: "Prospecção, agentes de IA, CRM, mídia paga: o que faz sentido, isolado ou integrado.", wide: false, kind: "" },
  { t: "Escopo e proposta", d: "Soluções, canais, suporte e prazo de implantação definidos para a sua realidade.", wide: false, kind: "" },
] as const;

export const indicators = [
  ["Reuniões qualificadas", "Conversas com o perfil certo, por canal"],
  ["Tempo de resposta", "Do primeiro contato à primeira resposta"],
  ["Conversão por etapa", "Onde o pipeline avança e onde trava"],
  ["CAC por canal", "Custo de aquisição de cada origem"],
  ["Receita por origem", "Quanto cada canal traz de vendas"],
  ["Follow-ups realizados", "Oportunidades acompanhadas até o fim"],
] as const;

/** Somente com autorização documentada do cliente. */
export const cases: { title: string; body: string; source: string }[] = [];

export const faq = [
  ["A Mosaico garante vendas?", "Não. Os resultados dependem da oferta, do mercado e da operação comercial da sua empresa. Estruturamos a aquisição, o atendimento e o acompanhamento para que menos oportunidades se percam, e medimos a evolução com indicadores combinados com você."],
  ["Preciso parar de anunciar?", "Não. A Mosaico não é contra anúncios, e sim contra a dependência de um único canal. A mídia paga pode complementar a prospecção ativa quando fizer sentido para a estratégia, com orçamento próprio."],
  ["A prospecção ativa exige verba de anúncios?", "Não. A prospecção ativa está incluída no pacote que a contempla e funciona sem verba de anúncios. Se a estratégia incluir mídia paga, ela tem orçamento próprio."],
  ["Posso contratar só o CRM ou só o agente de IA?", "Sim, conforme a necessidade. As soluções podem ser contratadas individualmente ou de forma integrada, de acordo com o diagnóstico."],
  ["Quais canais vocês usam?", "WhatsApp, Instagram e LinkedIn são possibilidades, sujeitas à homologação e às regras de cada plataforma. Os canais são definidos no diagnóstico, conforme o seu público e as autorizações disponíveis."],
  ["Vocês fazem disparo em massa?", "Não. A abordagem é personalizada para o perfil de cliente ideal, respeitando as regras dos canais, o opt-out e a base legal para contato."],
  ["O agente de IA substitui o meu vendedor?", "Não. O agente cuida do atendimento inicial, da qualificação e do agendamento, e encaminha para uma pessoa da sua equipe quando a conversa pede. A negociação e o fechamento continuam com o seu time."],
  ["Preciso acessar a plataforma?", "Na fase inicial, a administração fica com a Mosaico. As interfaces operacionais e as entregas são definidas no projeto."],
  ["Para que tipo de empresa faz sentido?", "Especialmente para empresas de serviços B2B, consultorias, corretoras e prestadores de serviços com venda consultiva e equipe comercial ativa. Negócios com volume relevante de atendimento, como clínicas e serviços locais, podem começar por agentes de IA e CRM."],
  ["Como é o preço?", "Sob proposta, conforme o escopo definido no diagnóstico. A implantação é contratada na assinatura e a mensalidade começa a partir da ativação."],
] as const;

export const finalCta = {
  kicker: "Diagnóstico comercial",
  title: "Sua próxima oportunidade não precisa ficar esquecida.",
  lead: "Vamos entender sua aquisição e seu processo comercial e mostrar quais soluções fazem sentido para o seu negócio.",
  bullets: [
    "Mapeamento de origem, volume e atendimento dos seus leads",
    "Demonstração de prospecção, agentes de IA e CRM aplicada à sua realidade",
    "Escopo e proposta sob medida, sem compromisso",
  ],
  submit: "Solicitar diagnóstico comercial",
};

/** Assistente de cadastro (LeadBot). */
export const bot = {
  page: "empresas" as const,
  formId: "diagnostico",
  teaser: "Oi! Quer descobrir onde sua empresa está perdendo oportunidades? Eu monto seu pedido de diagnóstico comercial em menos de 1 minuto.",
  orgLabel: "da empresa",
  orgAsk: "Qual é o nome da sua empresa?",
  desafioAsk: "Hoje, qual é o principal desafio comercial?",
  desafios: challenges,
  porteAsk: "Quantas pessoas formam a equipe comercial?",
  portes: teamSizes.map((t) => ({ value: t, label: t === "Só eu" ? t : `${t} pessoas` })),
};
