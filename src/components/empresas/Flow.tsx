"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/tracking";

/** Demonstração ILUSTRATIVA do fluxo comercial (dados fictícios). */
const Sh = ({ t, tag, cls = "" }: { t: string; tag: string; cls?: string }) => (
  <div className="sh"><b>{t}</b><span className={`tag ${cls}`}>{tag}</span></div>
);
const Rows = ({ r }: { r: [string, string][] }) => (
  <div className="rows">{r.map(([a, b]) => <div key={a} className="row"><span>{a}</span>{b}</div>)}</div>
);

type Step = { t: string; icon: string; hum?: boolean; d: string; h: string; ui: ReactNode };
const Bubble = ({ me, who, children }: { me?: boolean; who: string; children: ReactNode }) => (
  <div className={`bub${me ? " me" : ""}`}><small>{who}</small>{children}</div>
);
const steps: Step[] = [
  { t: "Prospecção", icon: "target",
    d: "Definimos com você o perfil de cliente ideal por segmento, cargo, localização e porte. Identificamos potenciais clientes e organizamos abordagens personalizadas no LinkedIn, Instagram e WhatsApp.",
    h: "Abordagens personalizadas, dentro das regras de cada canal, com opt-out e base legal para contato.",
    ui: <><Sh t="Perfil de cliente ideal" tag="Definido" cls="ok" /><Rows r={[["Segmento", "Escritórios de contabilidade"], ["Cargo", "Sócio ou diretor"], ["Localização", "Grande São Paulo"], ["Porte", "10 a 50 funcionários"], ["Canais", "LinkedIn · Instagram · WhatsApp"]]} />
      <p className="note" style={{ marginTop: 12 }}>42 potenciais clientes identificados · abordagens em revisão</p></> },
  { t: "Atendimento com IA", icon: "bot", hum: true,
    d: "Quando o contato responde, um agente de IA atende na hora, faz as perguntas de qualificação que a sua equipe definiu e agenda a conversa com o vendedor.",
    h: "O agente encaminha para uma pessoa da equipe sempre que a conversa pede.",
    ui: <><Sh t="Conversa · WhatsApp" tag="Qualificado" cls="ok" /><div className="chat">
      <Bubble who="Carla · Contabilidade Vértice">Oi! Vi a mensagem de vocês. Como funciona?</Bubble>
      <Bubble me who="Agente de IA">Oi, Carla! Posso fazer três perguntas rápidas para entender o momento do escritório?</Bubble>
      <Bubble who="Carla">Pode sim.</Bubble>
      <Bubble me who="Agente de IA">Obrigado! Agendei uma conversa com o Rafael na quinta, às 10h. Ele já recebeu o resumo.</Bubble>
    </div></> },
  { t: "CRM", icon: "database",
    d: "Cada oportunidade entra no CRM com origem, etapa, responsável e próxima ação. Leads são distribuídos e os follow-ups saem no tempo certo, sem depender de lembrete.",
    h: "As regras de distribuição e de follow-up são definidas pela sua equipe.",
    ui: <><Sh t="Contabilidade Vértice" tag="Reunião agendada" cls="or" /><Rows r={[["Origem", "Prospecção · LinkedIn"], ["Responsável", "Rafael"], ["Etapa", "Reunião · quinta, 10h"], ["Próxima ação", "Follow-up automático 2 dias após a reunião"], ["Histórico", "Abordagem, conversa e qualificação registradas"]]} /></> },
  { t: "Vendedor", icon: "user", hum: true,
    d: "O vendedor recebe a oportunidade com contexto e foca no que exige decisão humana: a conversa, a proposta e o fechamento.",
    h: "A negociação e o fechamento continuam com o seu time.",
    ui: <><Sh t="Agenda do vendedor · Rafael" tag="Em andamento" /><div className="tl">
      {([["y", "Oportunidade recebida com resumo da qualificação", "seg, 14:05"], ["y", "Reunião realizada", "qui, 10:00"], ["y", "Proposta enviada", "qui, 16:30"], ["w", "Follow-up programado", "sáb · automático"]] as const).map(([c, a, b]) => (
        <div key={a} className={c}><span>{a}<small>{b}</small></span></div>))}
    </div></> },
  { t: "Inteligência", icon: "chart",
    d: "Indicadores por canal e por etapa mostram de onde vêm as melhores oportunidades e onde o pipeline trava. A decisão sobre verba e esforço fica baseada em dados.",
    h: "Relatórios com leitura e próximos passos revisados pela equipe Mosaico.",
    ui: <><Sh t="Reuniões qualificadas por canal" tag="Rascunho" /><div className="cbars">
      {([["Prospecção ativa", 78], ["Indicações", 44], ["Mídia paga", 52], ["Site", 30]] as const).map(([n, v]) => <div key={n}><span>{n}</span><span className="t"><i style={{ width: `${v}%` }} /></span></div>)}
    </div>
      <div style={{ marginTop: 12 }}><Rows r={[["Leitura", "Contabilidade responde melhor no início da semana"], ["Próximo passo", "Testar novo segmento no LinkedIn"]]} /></div></> },
];

export function FlowEmpresas() {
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

  const pick = (n: number) => { setAuto(false); go(n); track("flow_step_view", { page_type: "empresas", step: steps[(n + steps.length) % steps.length].t }); };
  const s = steps[i];
  const frac = i / (steps.length - 1);
  return (
    <div ref={ref}>
      <div className="nodes n5" role="tablist" aria-label="Etapas do fluxo"
        onKeyDown={(e) => {
          if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
          e.preventDefault();
          const n = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) + steps.length) % steps.length;
          pick(n); tabs.current[n]?.focus();
        }}>
        <span className="prog" style={narrow ? { height: `calc(${frac} * (100% - 56px))` } : { width: `${frac * 80}%` }} />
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
