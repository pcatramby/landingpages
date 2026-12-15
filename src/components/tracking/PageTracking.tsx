"use client";
import { useEffect, useState } from "react";
import { captureAttribution } from "@/lib/attribution";
import { EVENT_LOG, track } from "@/lib/tracking";

/**
 * Comportamentos de página: captura de UTMs, lp_view, cliques em [data-cta],
 * section_view por id, CTA fixo no celular e, em preview, o painel de eventos.
 */
export function PageTracking({ page, sections, formId, preview, cta }: { page: string; sections: string[]; formId: string; preview: boolean; cta: string }) {
  const [log, setLog] = useState<{ event: string; rest: string }[]>([]);
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const onEv = (e: Event) => {
      const { event, ...rest } = (e as CustomEvent).detail as Record<string, unknown>;
      setLog((l) => [{ event: String(event), rest: Object.entries(rest).map(([k, v]) => `${k}=${v}`).join(" ") }, ...l].slice(0, 40));
    };
    window.addEventListener(EVENT_LOG, onEv);
    const a = captureAttribution();
    track("lp_view", { page_type: page, utm_source: a.utm_source || "(direto)", utm_campaign: a.utm_campaign });

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-cta]");
      if (el) track("cta_click", { page_type: page, cta_location: el.dataset.cta });
    };
    document.addEventListener("click", onClick);

    const seen = new Set<string>();
    const so = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.isIntersecting && !seen.has(x.target.id)) { seen.add(x.target.id); track("section_view", { page_type: page, section: x.target.id }); }
    }), { threshold: 0.4 });
    sections.forEach((id) => { const el = document.getElementById(id); if (el) so.observe(el); });

    let heroOut = false, formIn = false;
    const co = new IntersectionObserver((es) => es.forEach((x) => {
      if (x.target.id === "top") heroOut = !x.isIntersecting; else formIn = x.isIntersecting;
      setSticky(heroOut && !formIn);
    }));
    ["top", formId].forEach((id) => { const el = document.getElementById(id); if (el) co.observe(el); });

    return () => { window.removeEventListener(EVENT_LOG, onEv); document.removeEventListener("click", onClick); so.disconnect(); co.disconnect(); };
  }, [page, sections, formId]);

  return (
    <>
      <div className={`mcta${sticky ? " show" : ""}`}><a className="btn" href={`#${formId}`} data-cta="sticky_mobile">{cta}</a></div>
      {preview && (
        <div className={`evlog${open ? " open" : ""}`}>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>Eventos de rastreamento ({log.length})</button>
          <ol>{log.map((l, i) => <li key={log.length - i}><b>{l.event}</b> {l.rest}</li>)}</ol>
        </div>
      )}
    </>
  );
}
