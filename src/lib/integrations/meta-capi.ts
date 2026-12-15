import "server-only";
import { createHash } from "node:crypto";

/**
 * Meta Conversions API (evento Lead), enviada somente quando:
 *  - META_PIXEL_ID, META_CAPI_ACCESS_TOKEN e META_GRAPH_API_VERSION estão configurados;
 *  - o visitante aceitou cookies de marketing;
 *  - o lead foi entregue com sucesso ao destino.
 * O event_id é o mesmo enviado ao dataLayer, para o Pixel (via GTM) e a CAPI deduplicarem.
 * Opcional: META_TEST_EVENT_CODE para validar no Gerenciador de Eventos.
 */
const sha = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

export function capiConfigured() {
  return Boolean(process.env.META_PIXEL_ID && process.env.META_CAPI_ACCESS_TOKEN && process.env.META_GRAPH_API_VERSION);
}

export async function sendLeadEvent(i: {
  eventId: string; email: string; phone: string; firstName: string;
  url: string; ip?: string; userAgent?: string; fbp?: string; fbc?: string;
}) {
  const v = process.env.META_GRAPH_API_VERSION;
  const phone = i.phone.startsWith("55") ? i.phone : `55${i.phone}`;
  const body = {
    data: [{
      event_name: "Lead",
      event_time: Math.floor(Date.now() / 1000),
      event_id: i.eventId,
      action_source: "website",
      event_source_url: i.url,
      user_data: {
        em: [sha(i.email)], ph: [sha(phone)], fn: [sha(i.firstName)],
        client_ip_address: i.ip, client_user_agent: i.userAgent, fbp: i.fbp, fbc: i.fbc,
      },
    }],
    ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
  };
  const res = await fetch(
    `https://graph.facebook.com/${v}/${process.env.META_PIXEL_ID}/events?access_token=${encodeURIComponent(process.env.META_CAPI_ACCESS_TOKEN!)}`,
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(8_000) },
  );
  return res.ok;
}
