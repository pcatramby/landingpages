import { ImageResponse } from "next/og";
export const alt = "Mosaico OS para agências";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0A0A0A", color: "#F5F5F5" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#FF5A1F" }}>Mosaico OS · Sistema operacional de marketing</div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>Ganhe tempo, escale sua agência e entregue mais valor aos seus clientes.</div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#A1A1AA" }}>Briefing → Produção com IA → Aprovação → Mídia → Dados</div>
      </div>
    ),
    size,
  );
}
