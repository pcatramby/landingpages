import Image from "next/image";
/** Logos oficiais 2026 (arquivos originais, apenas recortados no espaço vazio). Não redesenhar. */
const files = { laranja: "/brand/laranja-h.png", branco: "/brand/branco-h.png", preto: "/brand/preto-h.png" };
export function Logo({ color = "laranja", height = 18 }: { color?: keyof typeof files; height?: number }) {
  return <Image src={files[color]} alt="Mosaico" width={Math.round(height * 8.75)} height={height} priority={color === "laranja"} />;
}
