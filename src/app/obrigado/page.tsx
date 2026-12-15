import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { ThanksTracking } from "@/components/tracking/ThanksTracking";

export const metadata: Metadata = { title: "Solicitação recebida", robots: { index: false, follow: false } };

/** Exibida somente após o servidor confirmar o recebimento do lead (o formulário redireciona para cá). */
export default function ObrigadoPage() {
  return (
    <>
      <nav aria-label="Principal"><div className="wrap"><Logo /></div></nav>
      <main className="band thanks">
        <div className="wrap">
          <div className="kicker">Solicitação recebida</div>
          <h1>Recebemos sua solicitação.</h1>
          <p className="lead">Nossa equipe entrará em contato pelo canal informado para combinar o diagnóstico e a demonstração.</p>
          <ol className="next">
            <li><b>Contato da equipe</b>Confirmamos os detalhes e o melhor horário para a conversa.</li>
            <li><b>Diagnóstico</b>Mapeamos sua operação e os principais gargalos.</li>
            <li><b>Demonstração</b>Mostramos como a solução se encaixa na sua rotina.</li>
          </ol>
          <p style={{ marginTop: 32 }}><Link className="btn ghost" href="/agencias">Voltar à página</Link></p>
        </div>
      </main>
      <ThanksTracking />
    </>
  );
}
