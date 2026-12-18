import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { CONSENT_TEXT_VERSION, cleanAttribution, digits, validateLead, type LeadInput } from "@/lib/lead";
import { bottlenecks, clientRanges } from "@/content/agencias";
import { challenges, teamSizes } from "@/content/empresas";
import { deliverLead, webhookConfigured } from "@/lib/integrations/webhook";
import { capiConfigured, sendLeadEvent } from "@/lib/integrations/meta-capi";

/**
 * POST /api/lead — recebe o formulário, valida, filtra spam e entrega ao destino autorizado.
 * Responde ok:true somente quando o destino confirmou o recebimento (2xx).
 * Sem LEAD_WEBHOOK_URL/SECRET configurados, responde 503 "not_configured": nunca simula sucesso.
 */
const ALLOWED: Record<LeadInput["page"], { porte: readonly string[]; desafio: readonly string[] }> = {
  agencias: { porte: clientRanges, desafio: bottlenecks },
  empresas: { porte: teamSizes, desafio: challenges },
};

// Limite simples por IP (memória da instância). Em produção, complemente com o firewall da Vercel ou um store compartilhado.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

const json = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const allowedOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  if (allowedOrigin && origin && new URL(allowedOrigin).origin !== origin) return json({ ok: false, error: "forbidden" }, 403);

  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return json({ ok: false, error: "rate_limited" }, 429);

  let input: Partial<LeadInput>;
  try { input = await request.json(); } catch { return json({ ok: false, error: "invalid_json" }, 400); }

  const page = input.page === "empresas" ? "empresas" : "agencias";
  // Honeypot preenchido ou envio rápido demais: descarta em silêncio, sem entregar nem registrar conversão.
  if (input.website || (input.elapsed_ms ?? 0) < 2500) return json({ ok: true, lead_id: null, discarded: true });

  const errors = validateLead(input, ALLOWED[page]);
  if (Object.keys(errors).length) return json({ ok: false, error: "validation", fields: errors }, 422);

  if (!webhookConfigured()) return json({ ok: false, error: "not_configured" }, 503);

  const leadId = randomUUID();
  const eventId = `lead_${leadId}`;
  const lead = {
    lead_id: leadId,
    event_id: eventId,
    pagina: page,
    oferta: page === "agencias" ? "diagnostico_demonstracao_mosaico_os" : "diagnostico_comercial",
    nome: input.nome!.trim(),
    empresa: input.empresa!.trim(),
    whatsapp: digits(input.whatsapp!),
    email: input.email!.trim().toLowerCase(),
    porte: input.porte,
    desafio: input.desafio,
    sinais: Array.isArray(input.sinais) ? input.sinais.filter((x): x is string => typeof x === "string").slice(0, 10).map((x) => x.slice(0, 80)) : [],
    formulario: input.form_location === "hero" || input.form_location === "bot" ? input.form_location : "final",
    consentimento: true,
    consentimento_versao: CONSENT_TEXT_VERSION,
    consentimento_marketing_cookies: Boolean(input.marketing_consent),
    origem: cleanAttribution(input.attribution),
    recebido_em: new Date().toISOString(),
  };

  try {
    const r = await deliverLead(lead);
    if (!r.ok) return json({ ok: false, error: "delivery_failed" }, 502);
  } catch {
    return json({ ok: false, error: "delivery_failed" }, 502);
  }

  if (capiConfigured() && input.marketing_consent) {
    const ua = request.headers.get("user-agent") || undefined;
    const url = request.headers.get("referer") || `${allowedOrigin || ""}/${page}`;
    after(() => sendLeadEvent({
      eventId, email: lead.email, phone: lead.whatsapp, firstName: lead.nome.split(" ")[0],
      url, ip: ip === "unknown" ? undefined : ip, userAgent: ua,
      fbp: typeof input.fbp === "string" ? input.fbp : undefined, fbc: typeof input.fbc === "string" ? input.fbc : undefined,
    }).catch(() => {}));
  }

  return json({ ok: true, lead_id: leadId, event_id: eventId });
}
