import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/site/Logo";
import { ConsentLink } from "@/components/tracking/ConsentLink";
import { isPreview } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a Mosaico trata dados pessoais coletados nas suas landing pages, conforme a LGPD.",
  alternates: { canonical: "/politica-de-privacidade" },
};

/**
 * Dados da empresa: preencher em COMPANY antes de publicar (ver README, "Pendências").
 * Texto preliminar: requer revisão jurídica.
 */
const COMPANY = {
  razaoSocial: "Mosaico Agência e Assessoria de Marketing Ltda (ME)",
  cnpj: "43.346.306/0001-07",
  emailPrivacidade: "contato@mosaicomarketing.com.br", // canal do encarregado (DPO)
};
const UPDATED = "28 de dezembro de 2026";
const P = ({ v, label }: { v: string; label: string }) => (v ? <>{v}</> : <mark className="pend">{label} (a preencher)</mark>);

export default function PrivacyPage() {
  return (
    <>
      <nav aria-label="Principal"><div className="wrap"><Link className="logo" href="/agencias" aria-label="Mosaico"><Logo /></Link></div></nav>
      <main className="doc band">
        <article className="wrap">
          {isPreview && <p className="pvnote">Versão preliminar para validação. Preencha os dados da empresa e submeta o texto à revisão jurídica antes de publicar.</p>}
          <h1>Política de Privacidade</h1>
          <p className="upd">Última atualização: {UPDATED}</p>

          <p>Esta política explica como a Mosaico trata os dados pessoais coletados em suas landing pages, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018, “LGPD”).</p>

          <h2>1. Quem é o controlador</h2>
          <p>O controlador dos dados é <P v={COMPANY.razaoSocial} label="Razão social" />, inscrita no CNPJ sob o nº <P v={COMPANY.cnpj} label="CNPJ" /> (“Mosaico”). Dúvidas e solicitações sobre dados pessoais podem ser enviadas ao encarregado pelo e-mail <P v={COMPANY.emailPrivacidade} label="E-mail do encarregado" />.</p>

          <h2>2. Quais dados coletamos</h2>
          <ul>
            <li><b>Dados que você informa no formulário:</b> nome, nome da empresa ou agência, WhatsApp, e-mail, faixa de clientes ativos ou tamanho da equipe comercial e principal desafio.</li>
            <li><b>Dados de origem da visita:</b> parâmetros de campanha (UTM), página de entrada, página de referência e identificadores de clique de anúncios, quando presentes no endereço visitado.</li>
            <li><b>Dados de navegação:</b> interações com a página, como cliques e seções visualizadas, coletados por cookies e tecnologias semelhantes somente quando você autoriza.</li>
            <li><b>Dados técnicos:</b> endereço IP e informações do navegador, usados para segurança e prevenção de abuso e, se você autorizar cookies de marketing, para medir conversões de anúncios.</li>
          </ul>

          <h2>3. Para que usamos e com qual base legal</h2>
          <div className="tbl"><table>
            <thead><tr><th>Finalidade</th><th>Base legal (LGPD)</th></tr></thead>
            <tbody>
              <tr><td>Entrar em contato para agendar e realizar o diagnóstico e a demonstração solicitados</td><td>Consentimento (art. 7º, I) e procedimentos preliminares a contrato a pedido do titular (art. 7º, V)</td></tr>
              <tr><td>Registrar a origem do contato para entender quais canais trazem solicitações</td><td>Legítimo interesse (art. 7º, IX)</td></tr>
              <tr><td>Medir o uso da página (Google Analytics)</td><td>Consentimento (art. 7º, I), por meio do banner de cookies</td></tr>
              <tr><td>Medir e otimizar anúncios (Meta e Google Ads)</td><td>Consentimento (art. 7º, I), por meio do banner de cookies</td></tr>
              <tr><td>Proteger o formulário contra spam, fraude e abuso</td><td>Legítimo interesse (art. 7º, IX)</td></tr>
            </tbody>
          </table></div>
          <p>Não usamos seus dados para decisões automatizadas que afetem seus interesses e não vendemos dados pessoais.</p>

          <h2>4. Com quem compartilhamos</h2>
          <p>Compartilhamos dados apenas com prestadores que nos ajudam a operar as páginas e o atendimento, sob contrato e na medida necessária: provedores de hospedagem, de automação de processos e de gestão de relacionamento com clientes (CRM). Com sua autorização de cookies, dados de navegação e de conversão são tratados por Google (Tag Manager, Analytics e Ads) e Meta (Pixel e Conversions API), conforme as políticas dessas empresas. Com a sua autorização de cookies de marketing, quando você envia o formulário, o e-mail e o telefone informados são enviados à Meta de forma codificada (hash), para medir os resultados dos anúncios; a Meta não recebe esses dados em texto aberto. Também podemos compartilhar dados quando exigido por lei ou autoridade competente.</p>

          <h2>5. Transferência internacional</h2>
          <p>Alguns prestadores podem armazenar ou processar dados fora do Brasil. Nesses casos, adotamos as salvaguardas previstas no art. 33 da LGPD, como cláusulas contratuais adequadas.</p>

          <h2>6. Por quanto tempo guardamos</h2>
          <p>Mantemos os dados do formulário pelo tempo necessário para o atendimento e o relacionamento comercial decorrente da sua solicitação, ou até que você peça a exclusão, salvo quando a lei exigir a guarda por mais tempo. Dados de navegação seguem os prazos de retenção configurados nas ferramentas de medição.</p>

          <h2>7. Seus direitos</h2>
          <p>Você pode, a qualquer momento: confirmar se tratamos seus dados; acessá-los; corrigir dados incompletos ou desatualizados; pedir anonimização, bloqueio ou eliminação de dados desnecessários; pedir a portabilidade; saber com quem compartilhamos; revogar o consentimento; e se opor a tratamentos baseados em legítimo interesse. Para exercer seus direitos, escreva para <P v={COMPANY.emailPrivacidade} label="E-mail do encarregado" />. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>

          <h2>8. Cookies</h2>
          <p>Usamos cookies necessários para o funcionamento da página e, somente com sua autorização, cookies de medição e de marketing. Você pode mudar sua escolha quando quiser: <ConsentLink />.</p>

          <h2>9. Segurança</h2>
          <p>Adotamos medidas técnicas e administrativas para proteger os dados, como conexão criptografada, acesso restrito às pessoas que precisam dos dados e credenciais de integração guardadas fora do código da página.</p>

          <h2>10. Alterações</h2>
          <p>Podemos atualizar esta política. A data da última atualização fica sempre no topo desta página.</p>

          <p style={{ marginTop: 40 }}><Link href="/agencias">← Voltar</Link></p>
        </article>
      </main>
    </>
  );
}
