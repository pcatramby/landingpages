"use client";
import { useEffect, useState } from "react";

/** Interface ILUSTRATIVA do Mosaico OS (dados fictícios). Substituir por captura real autorizada quando disponível. */
const clients: [string, string][] = [["Café Brasa", "#FF8A5C"], ["Aurora Odonto", "#93C5FD"], ["Nexa Imóveis", "#FDE68A"], ["Vila Pet", "#86EFAC"], ["Studio Lume", "#F9A8D4"], ["Rota Fit", "#C4B5FD"], ["Casa Oliva", "#FCD34D"]];
const cols = ["Briefing", "Produção IA", "Aprovação", "Mídia"];
const pool: [string, string][] = [["Carrossel · Semana do café", "Café Brasa"], ["Reels · Clareamento", "Aurora Odonto"], ["Anúncio · Lançamento Jardins", "Nexa Imóveis"], ["Stories · Banho e tosa", "Vila Pet"]];
const fixed: [number, string, string, string][] = [
  [0, "Post · Agenda de março", "Studio Lume", "Aguardando insumos"],
  [1, "Vídeo curto · Treino 20 min", "Rota Fit", "Versão 2 de 3"],
  [2, "Carrossel · Azeites", "Casa Oliva", "Com o cliente"],
  [2, "Post · Dia do cliente", "Aurora Odonto", "Revisão interna"],
  [3, "Campanha · Leads março", "Nexa Imóveis", "Verba aprovada"],
];
const stLabel = ["Briefing completo", "Gerando versões", "Aguardando cliente", "Pronta para ativar"];
const logs = ["Briefing recebido", "Peça gerada com IA · revisão humana", "Enviada para aprovação do cliente", "Aprovada · ativação autorizada pelo cliente"];

export function HeroOS() {
  const [s, setS] = useState({ hp: 0, hc: 0 });
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setS(({ hp, hc }) => (hp >= 3 ? { hp: 0, hc: hc + 1 } : { hp: hp + 1, hc })), 2200);
    return () => clearInterval(t);
  }, []);
  const live = pool[s.hc % pool.length];
  const ap = fixed.filter((f) => f[0] === 2).length + (s.hp === 2 ? 1 : 0);
  return (
    <div>
      <div className="os" role="img" aria-label="Interface ilustrativa do Mosaico OS: lista de clientes e um quadro com as etapas briefing, produção com IA, aprovação e mídia, com uma peça avançando entre as etapas.">
        <div className="bar"><div className="dots"><i /><i /><i /></div><span className="t">Mosaico OS</span><span className="tag">Operação · semana atual</span></div>
        <div className="body">
          <aside>
            <div className="h">Clientes · 18 ativos</div>
            {clients.map(([n, c], i) => <div key={n} className={`c${i === 0 ? " on" : ""}`}><i style={{ background: c }}>{n[0]}</i>{n}</div>)}
          </aside>
          <main>
            <div className="kpis">
              {([[24 + s.hc, "peças nesta semana"], [ap, "aguardando aprovação"], [3, "contas de mídia conectadas"]] as const).map(([v, l]) => (
                <div key={l} className="kpi"><b>{v}</b><span>{l}</span></div>
              ))}
            </div>
            <div className="board">
              {cols.map((c, ci) => {
                const items = fixed.filter((f) => f[0] === ci);
                return (
                  <div key={c} className="col">
                    <div className="ch"><span>{c}</span><span>{items.length + (ci === s.hp ? 1 : 0)}</span></div>
                    {ci === s.hp && <div key={`${s.hc}-${s.hp}`} className="cd live"><b>{live[0]}</b><small>{live[1]}</small><span className="st">{stLabel[ci]}</span></div>}
                    {items.map((f) => <div key={f[1]} className="cd"><b>{f[1]}</b><small>{f[2]}</small><span className="st">{f[3]}</span></div>)}
                  </div>
                );
              })}
            </div>
          </main>
        </div>
        <div className="foot"><span className="pulse" /><span>{logs[s.hp]} · {live[1]}</span></div>
      </div>
      <p className="cap">Interface ilustrativa com dados fictícios</p>
    </div>
  );
}
