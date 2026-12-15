"use client";
import { useEffect } from "react";
import { track } from "@/lib/tracking";

/**
 * Página de obrigado: registra visualização somente se chegou de um envio confirmado nesta sessão.
 * A conversão (generate_lead) já foi disparada no formulário, após a confirmação do servidor;
 * aqui não se dispara conversão para evitar contagem dupla ou acesso direto pela URL.
 */
export function ThanksTracking() {
  useEffect(() => {
    let origin: string | null = null;
    try { origin = sessionStorage.getItem("mosaico_lead_ok"); sessionStorage.removeItem("mosaico_lead_ok"); } catch {}
    if (origin) track("thank_you_view", { page_type: origin });
  }, []);
  return null;
}
