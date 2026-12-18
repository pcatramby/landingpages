"use client";
import { useEffect, useState } from "react";

/** Pipeline comercial ILUSTRATIVO (empresas e dados fictícios). */
const channels: [string, string][] = [["LinkedIn", "#93C5FD"], ["Instagram", "#F9A8D4"], ["WhatsApp", "#86EFAC"], ["Anúncios", "#FDE68A"], ["Indicações", "#C4B5FD"], ["Site", "#FF8A5C"]];
const cols = ["Novo contato", "Qualificação", "Reunião", "Proposta"];
const pool: [string, string][] = [["Contabilidade Vértice", "LinkedIn"], ["Clínica Bem Viver", "WhatsApp"], ["Seguros Horizonte", "Instagram"], ["Consultoria Prisma", "LinkedIn"]];
const fixed: [number, string, string, string][] = [
  [0, "Engenharia Atlas", "Anúncios", "Aguardando resposta"],
  [1, "Arquitetura Linha", "Instagram", "Agente de IA"],
  [1, "Logística Rota Sul", "Indicações", "Em qualificação"],
  [2, "Advocacia Duarte", "LinkedIn", "Quinta, 10h"],
  [3, "Corretora Norte", "Site", "Follow-up em 2 dias"],
];
const stLabel = ["Abordagem enviada", "Qualificado pelo agente", "Reunião agendada", "Proposta enviada"];
const logs = ["Abordagem personalizada enviada", "Respondeu · agente de IA qualificou", "Reunião agendada na agenda do vendedor", "Proposta enviada · follow-up programado"];
const dot = (ch: string) => channels.find((c) => c[0] === ch)?.[1] || "#A1A1AA";
const Origin = ({ ch }: { ch: string }) => <small><i className="odot" style={{ background: dot(ch) }} />{ch}</small>;

export function HeroPipeline() {
  const [s, setS] = useState({ hp: 0, hc: 0 });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setS(({ hp, hc }) => (hp >= 3 ? { hp: 0, hc: hc + 1 } : { hp: hp + 1, hc })), 2200);
    return () => clearInterval(t);
  }, []);
  const live = pool[s.hc % pool.length];
  return (
    <div>
      <div className="os pipe" role="img" aria-label="Interface ilustrativa de um pipeline comercial: canais de origem e um quadro com as etapas novo contato, qualificação, reunião e proposta, com uma oportunidade avançando entre as etapas.">
        <div className="bar"><div className="dots"><i /><i /><i /></div><span className="t">Pipeline comercial</span><span className="tag">Esta semana</span></div>
        <div className="body">
          <aside>
            <div className="h">Origem dos contatos</div>
            {channels.map(([n, c]) => <div key={n} className={`c${n === live[1] ? " on" : ""}`}><i className="odot lg" style={{ background: c }} />{n}</div>)}
          </aside>
          <main>
            <div className="kpis">
              {([[38 + s.hc, "oportunidades abertas"], [s.hp >= 2 ? 7 : 6, "reuniões nesta semana"], ["4 min", "primeira resposta média"]] as const).map(([v, l]) => (
                <div key={l} className="kpi"><b>{v}</b><span>{l}</span></div>
              ))}
            </div>
            <div className="board">
              {cols.map((c, ci) => {
                const items = fixed.filter((f) => f[0] === ci);
                return (
                  <div key={c} className="col">
                    <div className="ch"><span>{c}</span><span>{items.length + (ci === s.hp ? 1 : 0)}</span></div>
                    {ci === s.hp && <div key={`${s.hc}-${s.hp}`} className="cd live"><b>{live[0]}</b><Origin ch={live[1]} /><span className="st">{stLabel[ci]}</span></div>}
                    {items.map((f) => <div key={f[1]} className="cd"><b>{f[1]}</b><Origin ch={f[2]} /><span className="st">{f[3]}</span></div>)}
                  </div>
                );
              })}
            </div>
          </main>
        </div>
        <div className="foot"><span className="pulse" /><span>{logs[s.hp]} · {live[0]}</span></div>
      </div>
      <p className="cap">Interface ilustrativa com dados fictícios</p>
    </div>
  );
}
