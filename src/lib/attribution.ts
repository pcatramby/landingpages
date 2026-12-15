/**
 * Captura e preserva a origem do visitante (first touch na sessão) para anexar ao lead.
 * Guardado em sessionStorage; nada é enviado sem o envio do formulário.
 */
export const ATTR_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term",
  "gclid", "gbraid", "wbraid", "fbclid", "ttclid", "li_fat_id",
] as const;
export type Attribution = Partial<Record<(typeof ATTR_KEYS)[number], string>> & {
  landing_page?: string; referrer?: string; first_seen?: string;
};
const KEY = "mosaico_attr";

export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  let saved: Attribution = {};
  try { saved = JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch {}
  const q = new URLSearchParams(location.search);
  const fresh: Attribution = {};
  ATTR_KEYS.forEach((k) => { const v = q.get(k); if (v) fresh[k] = v.slice(0, 200); });
  const out: Attribution = Object.keys(fresh).length
    ? { ...fresh, landing_page: location.pathname, referrer: document.referrer || "", first_seen: new Date().toISOString() }
    : { landing_page: location.pathname, referrer: document.referrer || "", first_seen: new Date().toISOString(), ...saved };
  try { sessionStorage.setItem(KEY, JSON.stringify(out)); } catch {}
  return out;
}

/** Mantém as UTMs em links internos entre páginas da LP. */
export function withAttribution(href: string): string {
  if (typeof window === "undefined" || !href.startsWith("/")) return href;
  const q = new URLSearchParams(location.search);
  const keep = new URLSearchParams();
  ATTR_KEYS.forEach((k) => { const v = q.get(k); if (v) keep.set(k, v); });
  const s = keep.toString();
  return s ? `${href}${href.includes("?") ? "&" : "?"}${s}` : href;
}

export function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return;
  return document.cookie.split("; ").find((c) => c.startsWith(name + "="))?.split("=")[1];
}
