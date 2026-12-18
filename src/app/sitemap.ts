import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/agencias", "/empresas", "/politica-de-privacidade"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/politica-de-privacidade" ? 0.3 : 1 }));
}
