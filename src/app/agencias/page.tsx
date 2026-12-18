import type { Metadata } from "next";
import { Footer, Nav, PreviewBanner } from "@/components/site/Chrome";
import { Icon } from "@/components/ui/Icon";
import { HeroOS } from "@/components/agencias/HeroOS";
import { ChaosToggle } from "@/components/agencias/ChaosToggle";
import { FlowDemo } from "@/components/agencias/FlowDemo";
import { Calculator } from "@/components/agencias/Calculator";
import { LeadForm } from "@/components/agencias/LeadForm";
import { Signals } from "@/components/agencias/Signals";
import { PageTracking } from "@/components/tracking/PageTracking";
import { LeadBot } from "@/components/site/LeadBot";
import { FaqList } from "@/components/site/FaqList";
import {
  bot, cases, contracting, controls, faq, finalCta, hero, implementation, indicators, modules, outcomes, strip, takeaways,
} from "@/content/agencias";
import { isPreview } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mosaico OS para agências",
  description: "Conecte briefings, produção com IA, aprovações, mídia e dados em um fluxo gerenciado. Ganhe tempo, escale sua agência e entregue mais valor aos seus clientes.",
  alternates: { canonical: "/agencias" },
  openGraph: { title: "Mosaico OS para agências", description: "Do briefing à campanha, uma operação conectada e gerenciada pela Mosaico.", url: "/agencias" },
};

const SECTIONS = ["problema", "como-funciona", "simulador", "modulos", "implantacao", "o-que-voce-leva", "evidencias", "perguntas", "diagnostico"];
const Arrow = () => <Icon name="arrow" size={16} />;

export default function AgenciasPage() {
  return (
    <>
      <PreviewBanner />
      <Nav product="Mosaico OS para agências"
        links={[["#como-funciona", "Como funciona"], ["#simulador", "Simulador"], ["#implantacao", "Implantação"], ["#perguntas", "Perguntas"]]}
        cta={{ short: "Agendar", long: "demonstração", href: "#diagnostico" }} />

      <main>
        <header className="hero" id="top">
          <div className="wrap">
            <div className="copy">
              <div className="kicker">{hero.kicker}</div>
              <h1>{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <ul className="offer">{hero.offer.map((o) => <li key={o}>{o}</li>)}</ul>
              <div className="acts"><a className="btn ghost" href="#como-funciona" data-cta="hero_fluxo">{hero.secondary} <Arrow /></a></div>
            </div>
            <div className="hcard" id="agendar">
              <h2>{hero.formTitle}</h2>
              <p>{hero.micro}</p>
              <LeadForm location="hero" compact />
            </div>
            <div className="heroshot"><HeroOS /></div>
          </div>
        </header>

        <section className="strip" aria-label="Resumo">
          <div className="wrap">{strip.map(([b, t]) => <div key={b} className="i"><b>{b}</b>{t}</div>)}</div>
        </section>

        <section className="band light pain" id="problema">
          <div className="wrap">
            <div className="kicker">O problema</div>
            <h2>Sua agência cresceu.<br />Sua operação acompanhou?</h2>
            <p className="lead">Briefings dispersos, revisões intermináveis, entregas dependentes de pessoas-chave e campanhas que exigem acompanhamento manual. Cada novo cliente aumenta a complexidade, e a equipe passa mais tempo organizando do que pensando.</p>
            <div className="grid">
              <ChaosToggle />
              <div>
                <Signals />
                <p className="turn">O <strong>Mosaico OS</strong> conecta as etapas da operação para que sua equipe tenha mais visibilidade e foco no que realmente exige decisões humanas.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="band flow" id="como-funciona">
          <div className="wrap">
            <div className="top">
              <div><div className="kicker">Como funciona</div><h2>Do briefing à campanha,<br />uma operação conectada.</h2></div>
              <p className="lead" style={{ maxWidth: "44ch", margin: 0 }}>Selecione cada etapa para ver o que acontece no fluxo e onde a sua equipe mantém o controle.</p>
            </div>
            <FlowDemo />
            <p className="note disc">Demonstração ilustrativa com dados fictícios. A ativação de mídia sempre depende de aprovações, permissões e integrações homologadas no escopo contratado.</p>
          </div>
        </section>

        <section className="band light alt calc" id="simulador">
          <div className="wrap">
            <div className="kicker">Ganhos operacionais</div>
            <h2>Quanto tempo sua operação<br />pode liberar?</h2>
            <p className="lead">Simule com os números da sua agência. O resultado mostra capacidade liberada e o valor equivalente dessas horas, para orientar a conversa no diagnóstico.</p>
            <Calculator />
          </div>
        </section>

        <section className="band mods" id="modulos">
          <div className="wrap">
            <div className="kicker">Módulos</div>
            <h2>Mais capacidade.<br />Menos improviso.</h2>
            <p className="lead">Padronize a produção, reduza etapas manuais, acompanhe aprovações e tenha clareza sobre cada cliente. Cada módulo resolve uma parte da rotina, e juntos formam uma operação previsível.</p>
            <div className="bento">
              {modules.map((m) => (
                <article key={m.t} className={`m${m.wide ? " w" : ""}`}>
                  <span className="ic"><Icon name={m.icon} /></span><h3>{m.t}</h3><p>{m.d}</p><div className="ben">{m.b}</div>
                </article>
              ))}
            </div>
            <div className="ctrls">{controls.map(([b, t]) => <div key={b}><b>{b}</b>{t}</div>)}</div>
            <div className="outs" aria-label="Benefícios para a agência">{outcomes.map((o) => <span key={o}>{o}</span>)}</div>
          </div>
        </section>

        <section className="band light impl" id="implantacao">
          <div className="wrap">
            <div className="kicker">Implantação e suporte</div>
            <h2>Da configuração à<br />operação assistida.</h2>
            <p className="lead">Não é só mais uma plataforma. Nossa equipe configura, integra e acompanha a operação com suporte guiado e escopo definido. Você não precisa administrar sozinho toda a infraestrutura.</p>
            <div className="grid">
              <div className="steps">
                {implementation.map((s, i) => (
                  <div key={s.t} className={`st${i === implementation.length - 1 ? " go" : ""}`}>
                    <span className="k">{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p><div className="who">{s.who}</div></div>
                  </div>
                ))}
              </div>
              <div className="side">
                <div className="box dark"><div className="d">15–20<small>dias</small></div><p>Prazo de referência para implantação, contado a partir do recebimento dos insumos e acessos necessários, conforme o escopo.</p></div>
                <div className="box"><b className="h">Como funciona a contratação</b><ul>{contracting.map((c) => <li key={c}>{c}</li>)}</ul></div>
              </div>
            </div>
          </div>
        </section>

        <section className="band light alt takes" id="o-que-voce-leva">
          <div className="wrap">
            <div className="kicker">Diagnóstico</div>
            <h2>O que você leva<br />do diagnóstico.</h2>
            <p className="lead">Uma conversa objetiva sobre a sua operação, com material para decidir, mesmo que você não contrate agora.</p>
            <div className="tk">
              {takeaways.map((t, i) => (
                <article key={t.t} className={t.wide ? "w" : undefined}>
                  <span className="n">{i + 1} de {takeaways.length}</span><h3>{t.t}</h3><p>{t.d}</p>
                  {t.kind === "rows" && <div className="mini"><div>Clientes ativos<i>sua carteira</i></div><div>Peças por mês<i>seu volume</i></div><div>Ciclos de aprovação<i>por peça</i></div></div>}
                  {t.kind === "rank" && <div className="rk">{([["Aprovações", 92], ["Revisões", 74], ["Briefings", 58], ["Relatórios", 40]] as const).map(([l, v]) => <div key={l}><span>{l}</span><s style={{ width: `${v}%` }} /></div>)}<p className="note">Exemplo ilustrativo</p></div>}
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
            <p className="lead">Preferimos mostrar o fluxo real em uma demonstração a prometer números. Na implantação, definimos com você os indicadores que vão mostrar a evolução da operação.</p>
            <div className="grid">
              <div className="ind">{indicators.map(([b, t]) => <div key={b}><b>{b}</b><span>{t}</span></div>)}</div>
              <div className="demo">
                <span className="tag or" style={{ alignSelf: "flex-start" }}>Demonstração ao vivo</span>
                <h3>Acompanhe um briefing do início ao relatório, com a sua operação em mente.</h3>
                <p>Na demonstração, mostramos o fluxo do Mosaico OS e mapeamos onde estão os gargalos da sua agência: briefing, produção, aprovação, mídia ou dados.</p>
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
            <FaqList items={faq} page="agencias" />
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
            <LeadForm location="final" />
          </div>
        </section>
      </main>

      <Footer />
      <LeadBot cfg={bot} />
      <PageTracking page="agencias" sections={SECTIONS} formId="diagnostico" preview={isPreview} cta={hero.cta} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }).replace(/</g, "\\u003c") }} />
    </>
  );
}
