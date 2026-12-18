/** Esquema do lead e validação compartilhada entre navegador e servidor (sem dependências). */
import { ATTR_KEYS, type Attribution } from "./attribution";

export const CONSENT_TEXT_VERSION = "2026-12-15";

export type LeadInput = {
  page: "agencias" | "empresas";
  nome: string;
  empresa: string;          // nome da agência ou da empresa
  whatsapp: string;         // somente dígitos
  email: string;
  porte: string;            // faixa de clientes ativos (agências) ou tamanho do time comercial (empresas)
  desafio: string;          // principal gargalo / desafio
  consentimento: boolean;
  consentimento_versao: string;
  website?: string;         // honeypot: deve chegar vazio
  elapsed_ms?: number;      // tempo entre a abertura e o envio do formulário
  attribution?: Attribution;
  fbp?: string; fbc?: string;
  marketing_consent?: boolean;
  sinais?: string[];        // sinais marcados no autodiagnóstico
  form_location?: "hero" | "final" | "bot";
};

export const digits = (v: string) => v.replace(/\D/g, "");
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => { const d = digits(v); return d.length >= 10 && d.length <= 13; };

export type FieldErrors = Partial<Record<"nome" | "empresa" | "whatsapp" | "email" | "porte" | "desafio" | "consentimento", string>>;

export function validateLead(l: Partial<LeadInput>, allowed?: { porte: readonly string[]; desafio: readonly string[] }): FieldErrors {
  const e: FieldErrors = {};
  if (!l.nome || l.nome.trim().length < 2 || l.nome.length > 120) e.nome = "Informe seu nome.";
  if (!l.empresa || l.empresa.trim().length < 2 || l.empresa.length > 160) e.empresa = "Informe o nome da empresa.";
  if (!l.whatsapp || !isPhone(l.whatsapp)) e.whatsapp = "Informe um WhatsApp com DDD.";
  if (!l.email || !isEmail(l.email) || l.email.length > 200) e.email = "Informe um e-mail válido.";
  if (!l.porte || (allowed && !allowed.porte.includes(l.porte))) e.porte = "Selecione uma opção.";
  if (!l.desafio || (allowed && !allowed.desafio.includes(l.desafio))) e.desafio = "Selecione uma opção.";
  if (l.consentimento !== true) e.consentimento = "É preciso concordar para enviarmos o contato.";
  return e;
}

/** Remove campos desconhecidos da atribuição recebida do navegador. */
export function cleanAttribution(a: unknown): Attribution {
  if (!a || typeof a !== "object") return {};
  const src = a as Record<string, unknown>;
  const out: Attribution = {};
  [...ATTR_KEYS, "landing_page", "referrer", "first_seen"].forEach((k) => {
    const v = src[k];
    if (typeof v === "string" && v) (out as Record<string, string>)[k] = v.slice(0, 300);
  });
  return out;
}
