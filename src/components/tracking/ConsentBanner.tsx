"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export type Consent = { analytics: boolean; marketing: boolean; ts: string };
const KEY = "mosaico_consent";

export function readConsent(): Consent | null {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}

function apply(c: Consent) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void; dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  const gtag = w.gtag || ((...a: unknown[]) => w.dataLayer.push(a));
  const m = c.marketing ? "granted" : "denied";
  gtag("consent", "update", { analytics_storage: c.analytics ? "granted" : "denied", ad_storage: m, ad_user_data: m, ad_personalization: m });
  w.dataLayer.push({ event: "consent_update", consent_analytics: c.analytics, consent_marketing: c.marketing });
}

/** Banner de cookies (LGPD): recusar é tão fácil quanto aceitar; escolha guardada no navegador. */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setOpen(!readConsent()), 0);
    const reopen = () => setOpen(true);
    window.addEventListener("mosaico:consent-open", reopen);
    return () => { clearTimeout(t); window.removeEventListener("mosaico:consent-open", reopen); };
  }, []);
  if (!open) return null;
  const save = (c: Omit<Consent, "ts">) => {
    const full = { ...c, ts: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(full)); } catch {}
    apply(full); setOpen(false);
  };
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Preferências de cookies">
      <p>Usamos cookies para medir a navegação e, com sua permissão, para anúncios. Saiba mais na <Link href={site.privacyPath}>Política de Privacidade</Link>.</p>
      {custom && (
        <div className="opts">
          <label><input type="checkbox" checked disabled /> Necessários</label>
          <label><input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} /> Medição (Google Analytics)</label>
          <label><input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} /> Marketing (Meta e Google Ads)</label>
        </div>
      )}
      <div className="acts">
        <button type="button" className="btn ghost" onClick={() => save({ analytics: false, marketing: false })}>Recusar</button>
        {custom
          ? <button type="button" className="btn ghost" onClick={() => save({ analytics, marketing })}>Salvar escolhas</button>
          : <button type="button" className="btn ghost" onClick={() => setCustom(true)}>Personalizar</button>}
        <button type="button" className="btn" onClick={() => save({ analytics: true, marketing: true })}>Aceitar</button>
      </div>
    </div>
  );
}
