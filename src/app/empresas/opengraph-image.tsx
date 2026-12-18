import { ImageResponse } from "next/og";
export const alt = "Mosaico para empresas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0A0A0A", color: "#F5F5F5" }}>
        <div style={{ display: "flex", fontSize: 26, color: "#FF5A1F" }}>Mosaico · Marketing, vendas e inteligência artificial</div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>Conquiste novas oportunidades sem depender exclusivamente de anúncios pagos.</div>
        <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#A1A1AA" }}>Prospecção → Atendimento com IA → CRM → Vendedor → Inteligência</div>
      </div>
    ),
    size,
  );
}
