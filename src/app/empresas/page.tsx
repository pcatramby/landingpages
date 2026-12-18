import type { Metadata } from "next";
import { Footer, Nav, PreviewBanner } from "@/components/site/Chrome";
import { Icon } from "@/components/ui/Icon";
import { HeroPipeline } from "@/components/empresas/HeroPipeline";
import { ChaosEmpresas } from "@/components/empresas/Chaos";
import { SignalsEmpresas } from "@/components/empresas/Signals";
import { FlowEmpresas } from "@/components/empresas/Flow";
import { SimulatorEmpresas } from "@/components/empresas/Simulator";
import { LeadFormEmpresas } from "@/components/empresas/LeadForm";
import { PageTracking } from "@/components/tracking/PageTracking";
import { LeadBot } from "@/components/site/LeadBot";
import { FaqList } from "@/components/site/FaqList";
import {
  bot, cases, compareWith, contracting, controls, destinations, faq, finalCta, hero, implementation, indicators, solutions, sources, strip, takeaways,
} from "@/content/empresas";
import { isPreview } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mosaico para empresas | Prospecção ativa, agentes de IA e CRM",
  description: "Conquiste novas oportunidades sem depender exclusivamente de anúncios pagos. Prospecção ativa ultranichada no LinkedIn, Instagram e WhatsApp, integrada ao CRM, à inteligência artificial e à mídia paga quando fizer sentido.",
  alternates: { canonical: "/empresas" },
  openGraph: { title: "Mosaico para empresas", description: "Prospecção ativa, agentes de IA e CRM em uma operação comercial gerenciada pela Mosaico.", url: "/empresas" },
};

const SECTIONS = ["problema", "como-funciona", "multicanal", "simulador", "solucoes", "beneficios", "implantacao", "o-que-voce-leva", "evidencias", "perguntas", "diagnostico"];

export default function EmpresasPage() {
  return (
    <>
      <PreviewBanner />
      <Nav product="Mosaico para empresas"
        links={[["#como-funciona", "Como funciona"], ["#solucoes", "Soluções"], ["#simulador", "Simulador"], ["#perguntas", "Perguntas"]]}
        cta={{ short: "Solicitar", long: "diagnóstico", href: "#diagnostico" }} />

      <main>
        <header className="hero" id="top">
          <div className="wrap">
            <div className="copy">
              <div className="kicker">{hero.kicker}</div>
              <h1>{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <ul className="offer">{hero.offer.map((o) => <li key={o}>{o}</li>)}</ul>
              <div className="acts"><a className="btn ghost" href="#como-funciona" data-cta="hero_fluxo">{hero.secondary} <Icon name="arrow" size={16} /></a></div>
            </div>
            <div className="hcard" id="agendar">
              <h2>{hero.cta}</h2>
              <p>{hero.micro}</p>
              <LeadFormEmpresas location="hero" compact />
            </div>
            <div className="heroshot"><HeroPipeline /></div>
          </div>
        </header>

        <section className="strip" aria-label="Resumo">
          <div className="wrap">{strip.map(([b, t]) => <div key={b} className="i"><b>{b}</b>{t}</div>)}</div>
        </section>

        <section className="band light pain" id="problema">
          <div className="wrap">
            <div className="kicker">O problema</div>
            <h2>Quantas oportunidades se perdem entre o primeiro contato e a venda?</h2>
            <p className="lead">Investimentos recorrentes em anúncios que nem sempre geram oportunidades aderentes, leads sem resposta, follow-ups esquecidos e baixa visibilidade do pipeline. A Mosaico estrutura a infraestrutura comercial para organizar essas etapas, sem depender de processos improvisados.</p>
            <div className="grid">
              <ChaosEmpresas />
              <div>
                <SignalsEmpresas />
                <p className="turn">A <strong>Mosaico</strong> organiza o caminho entre o primeiro contato e a venda, para que nenhuma oportunidade dependa de memória, sorte ou de um único canal.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="band flow" id="como-funciona">
          <div className="wrap">
            <div className="top">
              <div><div className="kicker">Como funciona</div><h2>Do primeiro contato à venda,<br />um caminho organizado.</h2></div>
              <p className="lead" style={{ maxWidth: "44ch", margin: 0 }}>Selecione cada etapa para ver o que acontece e onde a sua equipe mantém o controle.</p>
            </div>
            <FlowEmpresas />
            <p className="note disc">Demonstração ilustrativa com dados fictícios. Canais sujeitos à homologação e às regras de cada plataforma.</p>
          </div>
        </section>

        <section className="band mc" id="multicanal">
          <div className="wrap">
            <div className="kicker">Aquisição multicanal</div>
            <h2>Não somos contra anúncios.<br />Somos contra depender de um só canal.</h2>
            <p className="lead">A prospecção ativa leva sua mensagem direto ao perfil de cliente que você quer conquistar. A mídia paga entra quando fizer sentido. Tudo chega ao mesmo CRM e ao mesmo time comercial.</p>
            <div className="grid">
              <div className="srcs">
                {sources.map((s) => (
                  <div key={s.t} className={`src${s.main ? " main" : ""}`}>
                    <div className="top"><span className="ico"><Icon name={s.icon} /></span>{s.main && <span className="tag or">Sem verba de anúncios</span>}</div>
                    <h3>{s.t}</h3><p>{s.d}</p>
                  </div>
                ))}
              </div>
              <div className="to" aria-hidden="true"><Icon name="arrow" size={32} /></div>
              <div className="dests">
                {destinations.map((d, i) => (
                  <div key={d.t}>
                    <div className="dest"><span className="ico"><Icon name={d.icon} /></span><div><b>{d.t}</b><span>{d.d}</span></div></div>
                    {i < destinations.length - 1 && <div className="ln" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="band light alt calc" id="simulador">
          <div className="wrap">
            <div className="kicker">Oportunidades em jogo</div>
            <h2>Quanto vale o que fica<br />sem resposta?</h2>
            <p className="lead">Simule com os números da sua empresa. O resultado estima quantas oportunidades deixam de ser tratadas por mês e quanto elas podem representar, para orientar a conversa no diagnóstico.</p>
            <SimulatorEmpresas />
          </div>
        </section>

        <section className="band mods" id="solucoes">
          <div className="wrap">
            <div className="kicker">Soluções</div>
            <h2>Três soluções,<br />uma operação.</h2>
            <p className="lead">Contrate de forma individual ou integrada, de acordo com o diagnóstico. Juntas, elas cobrem o caminho da prospecção ao fechamento.</p>
            <div className="sols">
              {solutions.map((s) => (
                <article key={s.t} className="sol">
                  <div className="top"><span className="ico"><Icon name={s.icon} /></span><span className="tag">{s.k}</span></div>
                  <h3>{s.t}</h3><p>{s.d}</p>
                  <ul>{s.items.map((it) => <li key={it}><Icon name="tick" size={16} />{it}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="ctrls">{controls.map(([b, t]) => <div key={b}><b>{b}</b>{t}</div>)}</div>
          </div>
        </section>

        <section className="band light bnf" id="beneficios">
          <div className="wrap">
            <div className="kicker">Benefícios</div>
            <h2>Sua equipe vende.<br />A tecnologia organiza o caminho.</h2>
            <p className="lead">Estruture processos, acompanhe oportunidades e reduza tarefas manuais repetitivas. Seu time comercial passa menos tempo procurando contatos e lembrando de retornos, e mais tempo conversando com quem tem o perfil certo.</p>
            <div className="grid">
              <div className="box dark">
                <span className="n">Investimento comercial</span>
                <h3>E a verba que hoje vai só para anúncios?</h3>
                <p>Uma empresa que destina R$ 2 mil a R$ 5 mil ou mais por mês a anúncios pode avaliar redistribuir parte dessa verba para a aquisição ativa, conforme os resultados.</p>
                <p>Não é economia líquida garantida. Na comparação entram implantação, mensalidade, eventuais adicionais e a mídia contratada. O que conta é o resultado de cada canal.</p>
              </div>
              <div className="box">
                <b className="h">Para comparar com clareza</b>
                <ul>{compareWith.map((c) => <li key={c}>{c}</li>)}</ul>
                <p>Definimos esses indicadores com você antes da ativação.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="band light alt impl" id="implantacao">
          <div className="wrap">
            <div className="kicker">Implantação e suporte</div>
            <h2>Da configuração ao<br />suporte guiado.</h2>
            <p className="lead">A Mosaico implementa as soluções, realiza testes e oferece suporte guiado. Você não precisa montar nem administrar sozinho a infraestrutura comercial.</p>
            <div className="grid">
              <div className="steps">
                {implementation.map((s, i) => (
                  <div key={s.t} className={`st${i === implementation.length - 1 ? " go" : ""}`}>
                    <span className="k">{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p><div className="who">{s.who}</div></div>
                  </div>
                ))}
              </div>
              <div className="side">
                <div className="box dark"><span className="ic2"><Icon name="shield" size={28} /></span><b className="h" style={{ marginTop: 14 }}>Administração com a Mosaico</b><p>Na fase inicial, a administração das plataformas fica com a Mosaico. As interfaces operacionais e as entregas são definidas no projeto.</p></div>
                <div className="box" style={{ background: "#fff" }}><b className="h">Como funciona a contratação</b><ul>{contracting.map((c) => <li key={c}>{c}</li>)}</ul></div>
              </div>
            </div>
          </div>
        </section>

        <section className="band light takes" id="o-que-voce-leva">
          <div className="wrap">
            <div className="kicker">Diagnóstico</div>
            <h2>O que você leva<br />do diagnóstico.</h2>
            <p className="lead">Uma conversa objetiva sobre a sua aquisição e o seu processo comercial, com material para decidir, mesmo que você não contrate agora.</p>
            <div className="tk">
              {takeaways.map((t, i) => (
                <article key={t.t} className={t.wide ? "w" : undefined} style={{ background: "var(--l-bg2)" }}>
                  <span className="n">{i + 1} de {takeaways.length}</span><h3>{t.t}</h3><p>{t.d}</p>
                  {t.kind === "rows" && <div className="mini"><div>Ticket médio<i>seu valor</i></div><div>Origem dos leads<i>por canal</i></div><div>Tempo de resposta<i>hoje</i></div></div>}
                  {t.kind === "rank" && <div className="rk">{([["Follow-up", 92], ["Tempo de resposta", 74], ["Geração de leads", 58], ["Organização", 40]] as const).map(([l, v]) => <div key={l}><span>{l}</span><s style={{ width: `${v}%` }} /></div>)}<p className="note">Exemplo ilustrativo</p></div>}
                </article>
              ))}
            </div>
            <div style={{ marginTop: 32 }}><a className="btn" href="#diagnostico" data-cta="o_que_voce_leva">{finalCta.submit}</a></div>
          </div>
        </section>

        <section className="band ev" id="evidencias">
          <div className="wrap">
            <div className="kicker">Evidências</div>
            <h2>Veja funcionando.<br />Meça o que importa.</h2>
            <p className="lead">Preferimos mostrar o fluxo em uma demonstração a prometer números. Na implantação, definimos com você os indicadores que vão mostrar a evolução da aquisição e das vendas.</p>
            <div className="grid">
              <div className="ind">{indicators.map(([b, t]) => <div key={b}><b>{b}</b><span>{t}</span></div>)}</div>
              <div className="demo">
                <span className="tag or" style={{ alignSelf: "flex-start" }}>Demonstração ao vivo</span>
                <h3>Veja um contato percorrer o caminho da prospecção à proposta.</h3>
                <p>Na demonstração, mostramos prospecção, agente de IA e CRM funcionando juntos, e mapeamos onde as oportunidades da sua empresa se perdem hoje.</p>
                <a className="btn" href="#diagnostico" data-cta="evidencias">{hero.cta}</a>
              </div>
            </div>
            {cases.length > 0 && (
              <div className="ind" style={{ marginTop: 20 }}>{cases.map((c) => <div key={c.title}><b>{c.title}</b><span>{c.body}</span><span className="note"> Fonte: {c.source}</span></div>)}</div>
            )}
            {cases.length === 0 && isPreview && <div className="slot">Espaço reservado para case, depoimento ou métricas, somente após autorização documentada.</div>}
          </div>
        </section>

        <section className="band light faq" id="perguntas">
          <div className="wrap grid">
            <div>
              <div className="kicker">Perguntas frequentes</div>
              <h2>Antes da conversa.</h2>
              <p className="lead">Não encontrou sua dúvida? Ela pode entrar no diagnóstico.</p>
              <div style={{ marginTop: 28 }}><a className="btn" href="#diagnostico" data-cta="faq">Solicitar diagnóstico</a></div>
            </div>
            <FaqList items={faq} page="empresas" />
          </div>
        </section>

        <section className="band final" id="diagnostico">
          <div className="wrap grid">
            <div>
              <div className="kicker">{finalCta.kicker}</div>
              <h2>{finalCta.title}</h2>
              <p className="lead">{finalCta.lead}</p>
              <ul>{finalCta.bullets.map((b) => <li key={b}><Icon name="tick" size={16} />{b}</li>)}</ul>
            </div>
            <LeadFormEmpresas location="final" />
          </div>
        </section>
      </main>

      <Footer />
      <LeadBot cfg={bot} />
      <PageTracking page="empresas" sections={SECTIONS} formId="diagnostico" preview={isPreview} cta={hero.cta} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }).replace(/</g, "\\u003c") }} />
    </>
  );
}
