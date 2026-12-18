"use client";
import { useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/tracking";

/**
 * Simulador de oportunidades sem tratamento. Usa apenas os números informados pelo visitante.
 * Não é previsão nem promessa de vendas.
 */
const fields = [
  { id: "leads", l: "Novos contatos por mês", min: 10, max: 2000, step: 10, v: 120, u: "", h: "Todas as origens: anúncios, site, indicações, redes sociais." },
  { id: "perda", l: "Contatos sem resposta rápida ou sem follow-up", min: 0, max: 90, step: 1, v: 30, u: "%", h: "Sua estimativa honesta. Inclui quem esperou demais ou não recebeu retorno." },
  { id: "conv", l: "Conversão dos contatos bem atendidos", min: 1, max: 50, step: 0.5, v: 8, u: "%", h: "De cada 100 contatos atendidos e acompanhados, quantos viram venda." },
  { id: "ticket", l: "Ticket médio", min: 300, max: 100000, step: 100, v: 4000, u: "", money: true, h: "Valor médio de uma venda ou do primeiro contrato." },
] as const;
type Id = (typeof fields)[number]["id"];
const brl = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
const num = (n: number) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

export function SimulatorEmpresas() {
  const [v, setV] = useState<Record<Id, number>>({ leads: 120, perda: 30, conv: 8, ticket: 4000 });
  const [draft, setDraft] = useState<Partial<Record<Id, string>>>({});
  const touched = useRef(false);
  const set = (id: Id, n: number) => {
    const f = fields.find((x) => x.id === id)!;
    setV((o) => ({ ...o, [id]: Math.max(f.min, Math.min(f.max, n)) }));
    if (!touched.current) { touched.current = true; track("calculator_use", { page_type: "empresas" }); }
  };
  const lost = (v.leads * v.perda) / 100;
  const sales = (lost * v.conv) / 100;
  const value = sales * v.ticket;
  return (
    <div className="grid">
      <div className="inp">
        {fields.map((f) => (
          <div key={f.id} className="fld">
            <label htmlFor={`r_${f.id}`}>{f.l}<output>{"money" in f ? brl(v[f.id]) : num(v[f.id]) + f.u}</output></label>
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
          <div><b>{num(lost)}</b><span>oportunidades sem tratamento por mês</span></div>
          <div><b>{brl(value)}</b><span>em vendas potenciais por mês</span></div>
        </div>
        <div className="cmp">
          <div className="r"><span>Tratados</span><span className="t"><i style={{ width: `${100 - v.perda}%` }} /></span><b>{num(100 - v.perda)}%</b></div>
          <div className="r"><span>Sem retorno</span><span className="t"><i className="s" style={{ width: `${v.perda}%` }} /></span><b>{num(v.perda)}%</b></div>
        </div>
        <p style={{ fontSize: 16 }}>
          {lost > 0
            ? <>Com a sua taxa de conversão, isso equivale a cerca de <b>{num(sales)} venda{sales >= 2 ? "s" : ""}</b> por mês e <b>{brl(value * 12)}</b> em vendas potenciais por ano.</>
            : "Ajuste a porcentagem de contatos sem tratamento para ver as oportunidades em jogo."}
        </p>
        <p className="warn">Simulação com os dados que você informou. Não é previsão nem promessa de vendas: o resultado depende da oferta, do mercado e da operação comercial. O diagnóstico valida esses números com você.</p>
        <a className="btn" href="#diagnostico" data-cta="simulador">Validar esses números no diagnóstico <Icon name="arrow" size={16} /></a>
      </div>
    </div>
  );
}
