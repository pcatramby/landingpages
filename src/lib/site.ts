/** Configuração pública do site (somente variáveis NEXT_PUBLIC_*, seguras no navegador). */
export const site = {
  name: "Mosaico",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  /** "preview" exibe a faixa de validação e o painel de eventos. Em produção use "production". */
  mode: (process.env.NEXT_PUBLIC_SITE_MODE || "preview") as "preview" | "production",
  /** Enquanto não for "true", o formulário roda em modo demonstração e não chama a API. */
  leadsEnabled: process.env.NEXT_PUBLIC_LEADS_ENABLED === "true",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  privacyPath: "/politica-de-privacidade",
};
export const isPreview = site.mode !== "production";
