"use client";
import { useState } from "react";
import { pains } from "@/content/agencias";
import { Icon } from "@/components/ui/Icon";
import { track } from "@/lib/tracking";

export const SIGNALS_EVENT = "mosaico:signals";
export type SignalsDetail = { signals: string[]; gargalo?: string };

/** Autodiagnóstico: o visitante marca os sinais; o primeiro vira o gargalo sugerido nos formulários. */
export function Signals() {
  const [picked, setPicked] = useState<number[]>([]);
  const toggle = (i: number) => {
    const next = picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i];
    setPicked(next);
    track("signal_toggle", { page_type: "agencias", signal: pains[i].t, checked: next.includes(i) });
    window.dispatchEvent(new CustomEvent<SignalsDetail>(SIGNALS_EVENT, { detail: { signals: next.map((n) => pains[n].t) } }));
  };
  const send = () => {
    if (!picked.length) return;
    window.dispatchEvent(new CustomEvent<SignalsDetail>(SIGNALS_EVENT, { detail: { signals: picked.map((n) => pains[n].t), gargalo: pains[picked[0]].gargalo } }));
    track("signals_to_form", { page_type: "agencias", signals: picked.length });
  };
  return (
    <>
      <p className="plbl" id="plbl">Marque os sinais que você reconhece na sua operação</p>
      <div className="pains" role="group" aria-labelledby="plbl">
        {pains.map((p, i) => (
          <button key={p.t} type="button" role="checkbox" aria-checked={picked.includes(i)} onClick={() => toggle(i)}>
            <span className="bx" aria-hidden="true"><Icon name="tick" size={12} /></span><b>{p.t}</b><span className="d">{p.d}</span>
          </button>
        ))}
      </div>
      {picked.length > 0 && (
        <div className="ptally">
          <span>{picked.length === 1 ? "1 sinal marcado. Vamos olhar para ele no diagnóstico." : `${picked.length} sinais marcados. Vamos olhar para eles no diagnóstico.`}</span>
          <a className="btn" href="#diagnostico" data-cta="sinais" onClick={send}>Levar para o diagnóstico</a>
        </div>
      )}
    </>
  );
}
