/**
 * Camada única de eventos. Tudo passa pelo dataLayer do Google Tag Manager;
 * GA4 e Meta Pixel são configurados como tags no GTM a partir destes eventos.
 *
 * Eventos:
 *  lp_view               visualização da landing page
 *  cta_click             clique em CTA (cta_location)
 *  section_view          seção visualizada (section)
 *  flow_step_view        etapa do fluxo aberta (step)
 *  calculator_use        primeiro uso do simulador
 *  faq_open              pergunta aberta (question)
 *  form_start            primeiro foco no formulário
 *  form_validation_error validação falhou no navegador
 *  form_submit_attempt   envio iniciado
 *  form_submit_error     servidor recusou ou falhou
 *  generate_lead         envio CONFIRMADO pelo servidor (event_id para deduplicação com a Conversions API)
 *  schedule_confirmed    agendamento confirmado (disparar quando houver integração de agenda)
 */
type Params = Record<string, string | number | boolean | undefined>;
declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}
export const EVENT_LOG = "mosaico:event";

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  const payload = { event, ...params };
  (window.dataLayer = window.dataLayer || []).push(payload);
  window.dispatchEvent(new CustomEvent(EVENT_LOG, { detail: payload }));
}
