import "server-only";
import { createHmac } from "node:crypto";

/**
 * Entrega do lead ao destino autorizado: o Apps Script da planilha de leads (docs/planilha-leads.gs)
 * ou um webhook do n8n. O corpo é assinado com HMAC-SHA256, no header X-Mosaico-Signature (n8n)
 * e no parâmetro ?sig= da URL (o Apps Script não lê headers).
 * Configure LEAD_WEBHOOK_URL e LEAD_WEBHOOK_SECRET no ambiente; nunca no código.
 */
export function webhookConfigured() {
  return Boolean(process.env.LEAD_WEBHOOK_URL && process.env.LEAD_WEBHOOK_SECRET);
}

export async function deliverLead(payload: Record<string, unknown>): Promise<{ ok: boolean; status: number }> {
  const url = process.env.LEAD_WEBHOOK_URL!;
  const body = JSON.stringify(payload);
  const signature = createHmac("sha256", process.env.LEAD_WEBHOOK_SECRET!).update(body).digest("hex");
  const target = new URL(url);
  target.searchParams.set("sig", signature);
  const res = await fetch(target, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Mosaico-Signature": `sha256=${signature}` },
    body,
    signal: AbortSignal.timeout(10_000),
  });
  // O Apps Script responde 200 mesmo quando recusa; nesse caso o corpo traz {"ok": false}.
  const data = await res.json().catch(() => null) as { ok?: boolean } | null;
  return { ok: res.ok && data?.ok !== false, status: res.status };
}
