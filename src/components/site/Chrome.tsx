import Link from "next/link";
import { Logo } from "./Logo";
import { isPreview, site } from "@/lib/site";

export function PreviewBanner() {
  if (!isPreview) return null;
  return (
    <div className="pv">
      <b>Preview de validação.</b> Interfaces e dados são ilustrativos.
      {!site.leadsEnabled && " O formulário está em modo demonstração e não envia dados."}
    </div>
  );
}

export function Nav({ product, links, cta }: { product: string; links: [string, string][]; cta: { short: string; long: string; href: string } }) {
  return (
    <nav aria-label="Principal">
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Mosaico, início"><Logo /></a>
        <span className="prod">{product}</span>
        <div className="links">{links.map(([h, l]) => <a key={h} href={h}>{l}</a>)}</div>
        <a className="btn" href={cta.href} data-cta="nav">{cta.short} <span className="l">{cta.long}</span></a>
      </div>
    </nav>
  );
}

/** Ano do build: atualiza a cada deploy. */
const YEAR = 2026;

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo color="branco" height={16} />
        <span className="sig">Tecnologia que transforma crescimento em sistema.</span>
        <span>© {YEAR} Mosaico · <Link href={site.privacyPath}>Política de Privacidade</Link></span>
      </div>
    </footer>
  );
}
