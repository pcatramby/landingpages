/**
 * Conteúdo da landing page "Mosaico OS para agências".
 * Fonte: Documento 06 v1.1 (copy), Documento 02 (módulos e controles) e Documento 04 (fluxo).
 * Dados de interface são ilustrativos e fictícios; não representam clientes reais.
 * Para testes A/B, crie variantes deste objeto e selecione-as em src/app/agencias/page.tsx.
 */

export const hero = {
  kicker: "Mosaico OS · Sistema operacional de marketing",
  title: "Ganhe tempo, escale sua agência e entregue mais valor aos seus clientes.",
  lead:
    "Conecte briefings, produção com IA, aprovações, mídia e dados em um fluxo gerenciado. Reduza retrabalho e custos operacionais, aumente a capacidade produtiva e torne as entregas mais consistentes para favorecer a satisfação e a retenção.",
  cta: "Agendar demonstração do Mosaico OS",
  secondary: "Ver o fluxo",
  micro: "Conheça o fluxo e descubra onde sua operação pode ganhar eficiência.",
  /** Condições da oferta exibidas no hero. Duração e gratuidade não foram definidas nos documentos: não incluir sem validação. */
  offer: ["Diagnóstico da operação + demonstração", "Online, com a equipe Mosaico", "Para agências com cerca de 10 a 30 clientes ativos"],
  formTitle: "Agende sua demonstração do Mosaico OS",
};

export const strip = [
  ["Fluxo conectado", "Do cadastro do cliente ao relatório"],
  ["Controle humano", "Aprovação antes de qualquer publicação"],
  ["Serviço gerenciado", "A Mosaico configura, integra e acompanha"],
  ["15 a 20 dias", "Prazo de referência para implantação"],
] as const;

export const pains = [
  { t: "Briefings dispersos", d: "Pedidos chegam por áudio, mensagem e e-mail, e se perdem entre conversas.", icon: "list", gargalo: "Briefings dispersos" },
  { t: "Aprovações demoradas", d: "Peças prontas ficam paradas esperando retorno, e o prazo aperta.", icon: "clock", gargalo: "Aprovações demoradas" },
  { t: "Retrabalho constante", d: "Ajustes sucessivos consomem horas que não aparecem no planejamento.", icon: "redo", gargalo: "Retrabalho e revisões" },
  { t: "Dependência de pessoas-chave", d: "O conhecimento de cada cliente fica na cabeça de poucas pessoas.", icon: "user", gargalo: "Dependência de pessoas-chave" },
  { t: "Custos que crescem com a carteira", d: "Cada novo cliente parece exigir uma nova contratação.", icon: "trend", gargalo: "Custo operacional" },
  { t: "Pouca visibilidade de todos os clientes", d: "Acompanhar mídia, prazos e pendências exige conferência manual.", icon: "eye", gargalo: "Acompanhamento de mídia e dados" },
] as const;

/** Cartões do comparativo "Sem sistema / Com Mosaico OS" (ilustrativo). */
export const chaosChips = [
  { t: "Briefing por áudio no WhatsApp", d: "Cliente A · 23:41", warn: true, stage: "Briefing", pos: [4, 4, -6] },
  { t: "“Qual é a versão final?”", d: "E-mail com 14 respostas", warn: true, stage: "Briefing", pos: [52, 0, 4] },
  { t: "Planilha de status", d: "Desatualizada há 6 dias", warn: true, stage: "Fila de produção", pos: [20, 30, 3] },
  { t: "Aprovação pendente", d: "Sem resposta desde sexta", warn: true, stage: "Aprovação", pos: [62, 34, -3] },
  { t: "Arquivo final_v7_agora_vai.png", d: "Pasta compartilhada", warn: false, stage: "Produção IA", pos: [0, 58, 5] },
  { t: "Relatório de mídia", d: "Montado à mão, cliente por cliente", warn: false, stage: "Dados e relatórios", pos: [44, 62, -4] },
  { t: "“Só a Ana sabe como esse cliente gosta”", d: "Dependência de pessoa-chave", warn: true, stage: "Cadastro do cliente", pos: [10, 82, 2] },
  { t: "Ajuste de texto pela 4ª vez", d: "Retrabalho", warn: true, stage: "Aprovação", pos: [58, 84, -5] },
] as const;

export const modules = [
  { t: "Clientes e briefings", d: "Centralize informações, identidade e briefings de cada marca, com demandas organizadas.", b: "Menos tempo procurando informação e menos dependência de pessoas-chave.", icon: "card", wide: true },
  { t: "Produção com IA", d: "Fila de criativos, geração assistida por IA, versões e revisão em um só lugar.", b: "Mais capacidade produtiva com o mesmo time.", icon: "spark", wide: true },
  { t: "Aprovação", d: "Fluxo interno e com o cliente, envio de materiais e registro de status.", b: "Entregas mais previsíveis e menos retrabalho.", icon: "check", wide: false },
  { t: "Mídia", d: "Integração com contas de anúncio autorizadas (Meta Ads), fluxo de ativação autorizado e acompanhamento de campanhas.", b: "Visão de todas as campanhas sem conferência manual.", icon: "megaphone", wide: false },
  { t: "Inteligência", d: "Relatórios, indicadores e sugestões de otimização por cliente.", b: "Mais clareza para demonstrar valor e favorecer a renovação.", icon: "chart", wide: false },
  { t: "Suporte guiado", d: "Manutenção técnica e orientação de uso dentro do plano, com uma equipe que conhece a sua operação.", b: "Você não administra a infraestrutura sozinho.", icon: "clock", wide: true },
  { t: "Uma operação, todos os clientes", d: "Do primeiro briefing ao relatório mensal, cada etapa conectada à seguinte, com status visível para quem precisa.", b: "Escale a carteira sem multiplicar processos manuais.", icon: "list", wide: true },
] as const;

export const controls = [
  ["Aprovação humana", "Nenhum anúncio é publicado sem aprovação e verba autorizada."],
  ["Revisão de marca", "Criativos, textos e informações conferidos antes de seguir."],
  ["Acesso segregado", "Cada cliente da agência em seu próprio espaço."],
  ["Trilha de aprovação", "Quem aprovou, o quê e quando, sempre registrado."],
] as const;

export const outcomes = [
  "Ganho de tempo operacional", "Menos retrabalho", "Custos operacionais menores", "Mais capacidade produtiva",
  "Entregas previsíveis", "Processos organizados", "Mídia e indicadores acompanhados", "Melhor experiência do cliente",
  "Maior potencial de retenção", "Mais tempo para estratégia", "Escala sem crescer a equipe na mesma proporção",
];

export const implementation = [
  { t: "Diagnóstico", d: "Mapeamos operação, aprovações, clientes e gargalos para definir o escopo.", who: "Mosaico + agência" },
  { t: "Configuração e integração", d: "Configuramos ambiente, permissões, clientes, modelos, filas e contas de mídia autorizadas.", who: "Mosaico" },
  { t: "Testes", d: "Fazemos um teste de ponta a ponta com um cliente piloto da sua carteira.", who: "Mosaico + agência" },
  { t: "Ativação", d: "Capacitamos os operadores e a operação entra no ar com documentação.", who: "Mosaico + agência" },
  { t: "Suporte guiado recorrente", d: "Acompanhamos o uso, fazemos manutenção técnica e evoluímos o fluxo.", who: "Mosaico" },
];

export const contracting = [
  "Implantação contratada separadamente",
  "Mensalidade a partir da ativação",
  "Escopo por quantidade de marcas, produção, consumo e suporte",
  "Investimento sob proposta, após o diagnóstico",
];

export const indicators = [
  ["Horas por cliente", "Tempo de operação dedicado a cada marca"],
  ["Retrabalho", "Revisões, causas e tempo gasto"],
  ["Prazo de entrega", "Do briefing à aprovação final"],
  ["Satisfação", "Percepção do cliente sobre as entregas"],
  ["Renovação", "Clientes que permanecem na carteira"],
  ["Margem", "Custo de entrega por contrato"],
] as const;

/**
 * Cases, depoimentos e métricas: inserir somente com autorização documentada
 * (fonte, período, contexto). Enquanto a lista estiver vazia, a seção não exibe provas.
 */
export const cases: { title: string; body: string; source: string }[] = [];

export const faq = [
  ["Funciona com a minha equipe?", "Sim, mediante o mapeamento dos fluxos atuais no diagnóstico. Configuramos o Mosaico OS a partir da forma como sua agência já trabalha e capacitamos os operadores."],
  ["Preciso trocar todas as minhas ferramentas?", "Depende das integrações e do processo existente. No diagnóstico identificamos o que se conecta ao fluxo e o que pode continuar como está."],
  ["A IA produz tudo sozinha?", "Não. A produção é assistida por IA: as versões são geradas a partir do briefing e da identidade do cliente, e passam por revisão e aprovação humana. O Mosaico OS não substitui a direção criativa da agência."],
  ["Como funcionam as aprovações com os meus clientes?", "Internas e com o cliente acontecem no mesmo fluxo, com envio de materiais, comentários e registro de status. Fica claro quem aprovou, o quê e quando."],
  ["O Mosaico OS publica anúncios?", "A ativação acontece em contas de mídia integradas e autorizadas, como Meta Ads, somente após aprovação humana e verba autorizada. A ativação técnica segue o escopo contratado; verba de mídia e gestão estratégica podem ser contratadas à parte."],
  ["Vou ter acesso direto às plataformas?", "Na fase inicial, a administração da infraestrutura fica com a Mosaico. Sua agência recebe os entregáveis, as interfaces de operação e os indicadores definidos em contrato."],
  ["Quanto tempo leva a implantação?", "O prazo de referência é de 15 a 20 dias após o recebimento dos insumos e acessos necessários, conforme o escopo."],
  ["Como funciona o suporte?", "Suporte guiado recorrente, com manutenção técnica e orientação de uso dentro do plano contratado."],
  ["Para quantos clientes faz sentido?", "O Mosaico OS foi pensado para agências com produção recorrente, especialmente entre 10 e 30 clientes ativos. Carteiras maiores podem exigir um projeto sob medida, avaliado no diagnóstico."],
  ["Como é o preço?", "Sob proposta, conforme quantidade de marcas, volume de produção, consumo e suporte. A implantação é contratada separadamente e a mensalidade começa a partir da ativação."],
] as const;

export const finalCta = {
  kicker: "Diagnóstico e demonstração",
  title: "Descubra quanto da sua operação pode ser simplificado.",
  lead: "Vamos mapear seus gargalos e mostrar como o Mosaico OS pode se encaixar na rotina da sua agência.",
  bullets: [
    "Mapeamento do fluxo atual: briefing, produção, aprovação, mídia e dados",
    "Demonstração do Mosaico OS aplicada à sua realidade",
    "Escopo e proposta sob medida, sem compromisso",
  ],
  submit: "Solicitar diagnóstico e demonstração",
  success: "Recebemos sua solicitação. Nossa equipe entrará em contato pelo canal informado.",
};

export const clientRanges = ["1-9", "10-20", "21-30", "31+"] as const;
export const bottlenecks = [
  "Briefings dispersos", "Aprovações demoradas", "Retrabalho e revisões", "Capacidade de produção",
  "Dependência de pessoas-chave", "Acompanhamento de mídia e dados", "Custo operacional", "Outro",
] as const;

/** "O que você leva do diagnóstico" (itens do diagnóstico definidos no Documento 06). */
export const takeaways = [
  { t: "Raio-x da operação", d: "Volume de marcas, peças por mês, horas de briefing e revisão, ciclos de aprovação e contas de mídia, em um só retrato.", wide: true, kind: "rows" },
  { t: "Gargalos priorizados", d: "Onde a operação mais perde tempo hoje e o que atacar primeiro.", wide: true, kind: "rank" },
  { t: "Demonstração aplicada", d: "O fluxo do Mosaico OS percorrido com um caso parecido com a sua rotina.", wide: false, kind: "" },
  { t: "Estimativa de capacidade", d: "A simulação de horas liberadas refeita com os números reais da sua agência.", wide: false, kind: "" },
  { t: "Escopo e proposta", d: "Marcas, produção, contas de mídia, suporte e prazo de implantação definidos para a sua realidade.", wide: false, kind: "" },
] as const;

/** Assistente de cadastro (LeadBot). */
export const bot = {
  page: "agencias" as const,
  formId: "diagnostico",
  teaser: "Oi! Quer ver onde a operação da sua agência pode ganhar tempo? Eu monto seu pedido de diagnóstico e demonstração em menos de 1 minuto.",
  orgLabel: "da agência",
  orgAsk: "Qual é o nome da sua agência?",
  desafioAsk: "Hoje, qual é o maior gargalo da operação?",
  desafios: bottlenecks,
  porteAsk: "Quantos clientes ativos a agência atende hoje?",
  portes: clientRanges.map((r) => ({ value: r, label: `${r.replace("-", "–")} clientes` })),
};
