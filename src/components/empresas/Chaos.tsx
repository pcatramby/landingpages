"use client";
import { useState } from "react";
import { chaosChips } from "@/content/empresas";

export function ChaosEmpresas() {
  const [tidy, setTidy] = useState(false);
  return (
    <div className={`chaos${tidy ? " tidy" : ""}`}>
      <div className="lbl">
        <span>{tidy ? "Com a Mosaico: cada contato com etapa, responsável e próxima ação" : "Hoje: contatos espalhados e sem dono"}</span>
        <span className="sw" role="group" aria-label="Comparar operação">
          <button type="button" aria-pressed={!tidy} onClick={() => setTidy(false)}>Sem estrutura</button>
          <button type="button" aria-pressed={tidy} onClick={() => setTidy(true)}>Com Mosaico</button>
        </span>
      </div>
      <div className="chips">
        {chaosChips.map((c, i) => {
          const style = tidy
            ? { left: `${(i % 2) * 50}%`, top: `${Math.floor(i / 2) * 25}%`, transform: "none" }
            : { left: `${c.pos[0]}%`, top: `${c.pos[1]}%`, transform: `rotate(${c.pos[2]}deg)` };
          return (
            <div key={c.t} className={`chip${!tidy && c.warn ? " warn" : ""}`} style={style}>
              <span className="t">{c.t}</span><small>{tidy ? `Agora: ${c.stage}` : c.d}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}
