import "server-only";
import { createHmac } from "node:crypto";

/**
 * Entrega do lead ao destino autorizado (ex.: webhook de um fluxo n8n que grava no Ultraqualify CRM).
 * O corpo é assinado com HMAC-SHA256 (header X-Mosaico-Signature) para o n8n validar a origem.
 * Configure LEAD_WEBHOOK_URL e LEAD_WEBHOOK_SECRET no ambiente; nunca no código.
 */
export function webhookConfigured() {
  return Boolean(process.env.LEAD_WEBHOOK_URL && process.env.LEAD_WEBHOOK_SECRET);
}

export async function deliverLead(payload: Record<string, unknown>): Promise<{ ok: boolean; status: number }> {
  const url = process.env.LEAD_WEBHOOK_URL!;
  const body = JSON.stringify(payload);
  const signature = createHmac("sha256", process.env.LEAD_WEBHOOK_SECRET!).update(body).digest("hex");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Mosaico-Signature": `sha256=${signature}` },
    body,
    signal: AbortSignal.timeout(10_000),
  });
  return { ok: res.ok, status: res.status };
}
