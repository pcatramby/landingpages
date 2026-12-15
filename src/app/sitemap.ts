import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/agencias", "/politica-de-privacidade"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly", priority: p === "/agencias" ? 1 : 0.3 }));
}
