"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/tracking";

/** Demonstração ILUSTRATIVA do fluxo do Mosaico OS (dados fictícios). */
const Sh = ({ t, tag, cls = "" }: { t: string; tag: string; cls?: string }) => (
  <div className="sh"><b>{t}</b><span className={`tag ${cls}`}>{tag}</span></div>
);
const Rows = ({ r }: { r: [string, string][] }) => (
  <div className="rows">{r.map(([a, b]) => <div key={a} className="row"><span>{a}</span>{b}</div>)}</div>
);

type Step = { t: string; icon: string; hum?: boolean; d: string; h: string; ui: ReactNode };
const steps: Step[] = [
  { t: "Cadastro de clientes", icon: "card",
    d: "Cada cliente da agência ganha um espaço próprio com identidade, objetivos, tom de voz, modelos e contas de mídia autorizadas. A informação deixa de depender da memória da equipe.",
    h: "A agência define o que é cadastrado e quem acessa cada cliente.",
    ui: <><Sh t="Café Brasa" tag="Cliente ativo" cls="ok" /><Rows r={[["Segmento", "Cafeteria · 3 unidades"], ["Tom de voz", "Próximo, acolhedor, sem gírias"], ["Objetivo do mês", "Fluxo nas lojas em dias úteis"], ["Identidade", "Paleta, fontes e logos anexados"], ["Conta de mídia", "Conectada com permissão do cliente"]]} /></> },
  { t: "Briefing", icon: "doc",
    d: "O briefing entra em um formato padronizado, com objetivo, público, formato, prazo e referências. Nada começa com informação faltando.",
    h: "Briefings incompletos voltam para a agência antes de entrar na produção.",
    ui: <><Sh t="Novo briefing" tag="Completo" cls="ok" /><Rows r={[["Cliente", "Café Brasa"], ["Objetivo", "Divulgar a semana do café especial"], ["Formato", "Carrossel 1080 × 1350 · 5 telas"], ["Prazo", "Quinta-feira, 18h"], ["Referências", "2 arquivos · 1 link"]]} /></> },
  { t: "Fila de produção", icon: "queue",
    d: "As demandas de todos os clientes se organizam em uma fila única, com prioridade, prazo e responsável. Sua equipe sabe o que fazer agora e o que vem depois.",
    h: "A prioridade é definida pela agência e pode ser ajustada a qualquer momento.",
    ui: <><Sh t="Fila de produção" tag="12 demandas" /><div className="rows">
      {([["Carrossel · Semana do café", "Alta", "Qui"], ["Reels · Clareamento", "Média", "Sex"], ["Anúncio · Lançamento Jardins", "Alta", "Sex"], ["Stories · Banho e tosa", "Baixa", "Seg"]] as const).map(([a, p, d]) => (
        <div key={a} className="row q"><span style={{ color: "var(--ink)" }}>{a}</span><span className={`tag${p === "Alta" ? " or" : ""}`}>{p}</span><span className="tag">{d}</span></div>))}
    </div></> },
  { t: "Produção assistida por IA", icon: "spark", hum: true,
    d: "A IA gera versões a partir do briefing e da identidade do cliente. A equipe escolhe, ajusta e revisa. Menos tempo em tarefas repetitivas, mais tempo para a ideia.",
    h: "Toda peça gerada passa por revisão humana de criativo, texto e informações de marca.",
    ui: <><Sh t="Carrossel · Semana do café" tag="Versão 2 de 3" cls="or" /><div className="creative">
      <div className="art"><i>Tela 1 de 5</i><div className="ph" />Uma semana inteira para o café especial.</div>
      <div className="chk"><div className="y">Identidade visual aplicada</div><div className="y">Texto dentro do tom de voz</div><div>Informações de preço conferidas</div><div>Revisão do diretor de arte</div><p className="note" style={{ marginTop: 6 }}>Gerado com IA · revisão humana pendente</p></div>
    </div></> },
  { t: "Aprovação", icon: "check", hum: true,
    d: "Aprovação interna e com o cliente no mesmo fluxo, com comentários, versões e status registrados. Sem procurar a última versão no meio das conversas.",
    h: "Cada aprovação fica registrada, com quem aprovou e quando.",
    ui: <><Sh t="Trilha de aprovação" tag="Aprovada" cls="ok" /><div className="tl">
      {([["y", "Revisão interna concluída", "Direção de arte · ter, 15:20"], ["y", "Enviada ao cliente", "Link de aprovação · ter, 15:32"], ["w", "Ajuste solicitado: “trocar a foto da tela 3”", "Cliente · qua, 09:10"], ["y", "Versão 3 aprovada pelo cliente", "qua, 11:48"]] as const).map(([c, a, b]) => (
        <div key={a} className={c}><span>{a}<small>{b}</small></span></div>))}
    </div></> },
  { t: "Ativação autorizada de mídia", icon: "megaphone", hum: true,
    d: "Peças aprovadas seguem para campanhas em contas de mídia integradas, como Meta Ads, somente com autorização. A agência acompanha o que está ativo em cada cliente.",
    h: "Nenhum anúncio é publicado sem aprovação humana e verba autorizada pelo cliente.",
    ui: <><Sh t="Campanha · Semana do café" tag="Aguardando autorização" cls="or" /><Rows r={[["Conta", "Conta de anúncios do cliente"], ["Criativos", "Carrossel v3 · aprovado"], ["Verba", "Definida e aprovada pelo cliente"], ["Período", "7 dias"]]} />
      <div className="lock"><span className="note">Ativação liberada após autorização final</span><button type="button" disabled>Ativar campanha</button></div></> },
  { t: "Dados e relatórios", icon: "chart",
    d: "Indicadores de mídia e da operação reunidos por cliente, com leitura e próximos passos. Mais clareza para a agência e para o cliente na hora de renovar.",
    h: "Relatórios saem com contexto e recomendação revisados pela equipe.",
    ui: <><Sh t="Relatório mensal · Café Brasa" tag="Rascunho" /><div className="bars" aria-hidden="true">{[38, 52, 46, 64, 58, 72, 68, 80].map((v, i) => <i key={i} style={{ height: `${v}%` }} />)}</div>
      <div style={{ marginTop: 12 }}><Rows r={[["Leitura", "Campanha de dias úteis com melhor resposta às terças"], ["Próximo passo", "Testar novo formato de vídeo curto"]]} /></div></> },
];

export function FlowDemo() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = useCallback((n: number) => setI((n + steps.length) % steps.length), []);

  useEffect(() => {
    const mq = matchMedia("(max-width: 860px)");
    const upd = () => setNarrow(mq.matches);
    upd(); mq.addEventListener("change", upd);
    let started = false;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started && !matchMedia("(prefers-reduced-motion: reduce)").matches) { started = true; setAuto(true); }
    }, { threshold: 0.35 });
    if (ref.current) io.observe(ref.current);
    return () => { mq.removeEventListener("change", upd); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((n) => (n + 1) % steps.length), 4200);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (n: number) => { setAuto(false); go(n); track("flow_step_view", { step: steps[(n + steps.length) % steps.length].t }); };
  const s = steps[i];
  const frac = i / (steps.length - 1);
  return (
    <div ref={ref}>
      <div className="nodes" role="tablist" aria-label="Etapas do fluxo"
        onKeyDown={(e) => {
          if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
          e.preventDefault();
          const n = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + steps.length) % steps.length;
          pick(n); tabs.current[n]?.focus();
        }}>
        <span className="prog" style={narrow ? { height: `calc(${frac} * (100% - 56px))` } : { width: `${frac * 92}%` }} />
        {steps.map((st, n) => (
          <button key={st.t} ref={(el) => { tabs.current[n] = el; }} type="button" role="tab" id={`tab${n}`} aria-controls="stage"
            aria-selected={n === i} tabIndex={n === i ? 0 : -1} className={`node${st.hum ? " hum" : ""}${n === i ? " on" : ""}${n < i ? " done" : ""}`}
            onClick={() => pick(n)}>
            <span className="ic" style={{ position: "relative" }}><Icon name={st.icon} /></span><span>{st.t}</span>
          </button>
        ))}
      </div>
      <div className="stage" id="stage" role="tabpanel" aria-labelledby={`tab${i}`} aria-live="polite">
        <div>
          <span className="n">Etapa {i + 1} de {steps.length}</span>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
          <div className="hc"><Icon name="shield" /><span>{s.h}</span></div>
          <div className="ctl">
            <button type="button" aria-label="Etapa anterior" onClick={() => pick(i - 1)}>←</button>
            <button type="button" onClick={() => setAuto(!auto)}>{auto ? "Pausar" : "Reproduzir fluxo"}</button>
            <button type="button" aria-label="Próxima etapa" onClick={() => pick(i + 1)}>→</button>
          </div>
        </div>
        <div key={i} className="scr" aria-label="Tela ilustrativa">{s.ui}</div>
      </div>
    </div>
  );
}
