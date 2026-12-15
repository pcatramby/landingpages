import Script from "next/script";
import { site } from "@/lib/site";

/**
 * Google Tag Manager com Consent Mode v2.
 * O consentimento começa negado; o banner (ConsentBanner) atualiza conforme a escolha.
 * GA4, Meta Pixel e demais tags ficam configurados DENTRO do GTM (container NEXT_PUBLIC_GTM_ID).
 * Sem NEXT_PUBLIC_GTM_ID, nenhum script de terceiros é carregado; o dataLayer continua recebendo eventos.
 */
export function Analytics() {
  const id = site.gtmId;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-before-interactive-script-outside-document -- permitido no root layout do App Router */}
      <Script id="consent-default" strategy="beforeInteractive">{`
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{var c=JSON.parse(localStorage.getItem('mosaico_consent')||'null');if(c){gtag('consent','update',{analytics_storage:c.analytics?'granted':'denied',ad_storage:c.marketing?'granted':'denied',ad_user_data:c.marketing?'granted':'denied',ad_personalization:c.marketing?'granted':'denied'});}}catch(e){}
`}</Script>
      {id && /^GTM-[A-Z0-9]+$/.test(id) && (
        <Script id="gtm" strategy="afterInteractive">{`
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');
`}</Script>
      )}
    </>
  );
}
