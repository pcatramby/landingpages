"use client";
import { useRef, useState } from "react";
import { track } from "@/lib/tracking";

/**
 * Simulador de capacidade operacional liberada. Usa apenas os números informados pelo visitante.
 * Não representa economia financeira garantida.
 */
const fields = [
  { id: "cli", l: "Clientes ativos", min: 1, max: 60, step: 1, v: 18, u: "", h: "Quantidade de marcas atendidas hoje." },
  { id: "hrs", l: "Horas operacionais por cliente/mês", min: 2, max: 120, step: 1, v: 24, u: " h", h: "Briefing, produção, revisões, aprovações, mídia e relatórios." },
  { id: "sav", l: "Horas potencialmente economizadas por cliente/mês", min: 0, max: 60, step: 0.5, v: 5, u: " h", h: "Sua estimativa. Ajuste para um cenário conservador." },
  { id: "cost", l: "Custo médio da hora operacional", min: 20, max: 400, step: 5, v: 80, u: "", money: true, h: "Salários, encargos e estrutura divididos pelas horas trabalhadas." },
] as const;
type Id = (typeof fields)[number]["id"];
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const hf = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + " h";

export function Calculator() {
  const [v, setV] = useState<Record<Id, number>>({ cli: 18, hrs: 24, sav: 5, cost: 80 });
  const [draft, setDraft] = useState<Partial<Record<Id, string>>>({});
  const touched = useRef(false);
  const set = (id: Id, n: number) => {
    const f = fields.find((x) => x.id === id)!;
    setV((o) => ({ ...o, [id]: Math.max(f.min, Math.min(f.max, n)) }));
    if (!touched.current) { touched.current = true; track("calculator_use", { page_type: "agencias" }); }
  };
  const s = Math.min(v.sav, v.hrs);
  const total = v.cli * v.hrs, free = v.cli * s, after = total - free, value = free * v.cost;
  const perNew = v.hrs - s, extra = perNew > 0 ? Math.floor(free / perNew) : 0;
  const pct = total ? Math.round((free / total) * 100) : 0;

  return (
    <div className="grid">
      <div className="inp">
        {fields.map((f) => (
          <div key={f.id} className="fld">
            <label htmlFor={`r_${f.id}`}>{f.l}<output>{"money" in f ? brl(v[f.id]) : v[f.id].toLocaleString("pt-BR") + f.u}</output></label>
            <div className="pair">
              <input type="range" id={`r_${f.id}`} min={f.min} max={f.max} step={f.step} value={v[f.id]} aria-describedby={`h_${f.id}`}
                style={{ ["--p" as string]: `${((v[f.id] - f.min) / (f.max - f.min)) * 100}%` }}
                onChange={(e) => set(f.id, +e.target.value)} />
              <input className="num" type="number" min={f.min} max={f.max} step={f.step} inputMode="decimal" aria-label={f.l}
                value={draft[f.id] ?? String(v[f.id])}
                onChange={(e) => { setDraft((d) => ({ ...d, [f.id]: e.target.value })); if (e.target.value !== "") set(f.id, +e.target.value); }}
                onBlur={() => setDraft((d) => ({ ...d, [f.id]: undefined }))} />
            </div>
            <small id={`h_${f.id}`}>{f.h}</small>
          </div>
        ))}
      </div>
      <div className="res" aria-live="polite">
        <div className="big">
          <div><b>{hf(free)}</b><span>de capacidade liberada por mês</span></div>
          <div><b>{brl(value)}</b><span>valor equivalente dessas horas por mês</span></div>
        </div>
        <div className="cmp">
          <div className="r"><span>Hoje</span><span className="t"><i style={{ width: "100%" }} /></span><b>{hf(total)}</b></div>
          <div className="r"><span>Simulado</span><span className="t"><i style={{ width: `${total ? (after / total) * 100 : 0}%` }} /><i className="s" style={{ width: `${total ? (free / total) * 100 : 0}%` }} /></span><b>{hf(after)}</b></div>
        </div>
        <p style={{ fontSize: 16 }}>
          {free > 0 ? (<>
            Isso representa <b>{pct}%</b> da carga operacional atual e <b>{brl(value * 12)}</b> em horas equivalentes por ano.
            {extra > 0 && <> No novo padrão de {hf(perNew)} por cliente, essa capacidade corresponderia a cerca de <b>{extra} cliente{extra > 1 ? "s" : ""}</b> adicionais sem ampliar a equipe na mesma proporção.</>}
          </>) : "Ajuste as horas economizadas para ver a capacidade liberada."}
        </p>
        <p className="warn">Simulação com os dados que você informou. Não é uma promessa de economia: horas liberadas representam capacidade que pode ir para estratégia, relacionamento ou novos clientes, e não redução automática de despesas. Os ganhos reais são medidos após a implantação.</p>
        <a className="btn" href="#diagnostico" data-cta="simulador">Validar esses números no diagnóstico</a>
      </div>
    </div>
  );
}
