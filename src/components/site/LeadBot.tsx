"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { SIGNALS_EVENT, type SignalsDetail } from "@/components/agencias/Signals";
import { captureAttribution, readCookie } from "@/lib/attribution";
import { CONSENT_TEXT_VERSION, digits, isEmail, isPhone, type LeadInput } from "@/lib/lead";
import { site } from "@/lib/site";
import { track } from "@/lib/tracking";
import { readConsent } from "@/components/tracking/ConsentBanner";

/**
 * Assistente de cadastro guiado (roteiro fixo, sem IA). Aparece quando o visitante passa do meio da página,
 * faz as mesmas perguntas do formulário em conversa e envia pelo /api/lead (form_location "bot").
 * generate_lead só dispara depois que o servidor confirma a gravação.
 */
export type BotConfig = {
  page: LeadInput["page"];
  formId: string;               // id da seção do formulário final (para "prefiro o formulário")
  teaser: string;               // primeira mensagem
  orgLabel: string;             // "da sua agência" / "da sua empresa"
  orgAsk: string;               // pergunta pelo nome da organização
  desafioAsk: string;
  desafios: readonly string[];
  porteAsk: string;
  portes: readonly { value: string; label: string }[];
  outro?: string;               // valor de desafio usado como "outro", se existir
};

type Msg = { from: "bot" | "me"; text: string };
type Step = "intro" | "desafio" | "porte" | "nome" | "empresa" | "whatsapp" | "email" | "consent" | "sending" | "done";
const STORE = "mosaico_bot";
const now = () => Date.now();
const maskPhone = (v: string) => {
  const d = digits(v).slice(0, 11);
  if (d.length > 10) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
};

export function LeadBot({ cfg }: { cfg: BotConfig }) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);     // lançador e janela montados
  const [open, setOpen] = useState(false);           // janela aberta
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [step, setStep] = useState<Step>("intro");
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [err, setErr] = useState("");
  const [suggested, setSuggested] = useState("");
  const greeted = useRef(false);
  const data = useRef<Record<string, string>>({});
  const signals = useRef<string[]>([]);
  const t0 = useRef(0);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openRef = useRef<() => void>(() => {});
  const ev = useCallback((event: string, p: Record<string, string | number | boolean | undefined> = {}) => track(event, { page_type: cfg.page, ...p }), [cfg.page]);

  // Aparece ao passar do meio da página, uma vez por sessão; não abre por cima do formulário.
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(STORE) === "closed"; } catch {}
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (h <= 0 || scrollY / h < 0.42) return;
      const form = document.getElementById(cfg.formId)?.getBoundingClientRect();
      if (form && form.top < innerHeight && form.bottom > 0) return;
      const focused = document.activeElement?.closest("form");
      removeEventListener("scroll", onScroll);
      setVisible(true);
      ev("bot_shown");
      if (!seen && !focused) { openRef.current(); ev("bot_auto_open"); }
    };
    addEventListener("scroll", onScroll, { passive: true });
    const onSig = (e: Event) => { signals.current = (e as CustomEvent<SignalsDetail>).detail.signals; const g = (e as CustomEvent<SignalsDetail>).detail.gargalo; if (g) setSuggested(g); };
    addEventListener(SIGNALS_EVENT, onSig);
    return () => { removeEventListener("scroll", onScroll); removeEventListener(SIGNALS_EVENT, onSig); };
  }, [cfg.formId, ev]);

  useEffect(() => { document.documentElement.classList.toggle("bot-open", open); }, [open]);

  // Sem conversa iniciada, recolhe para o lançador quando um formulário da página entra na tela (não cobre o formulário).
  useEffect(() => {
    if (!open || step !== "intro") return;
    const els = ["agendar", cfg.formId].map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) setOpen(false); }, { threshold: 0.3 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [open, step, cfg.formId]);

  const say = useCallback((texts: string[], next?: Step) => {
    const fast = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTyping(true);
    texts.forEach((t, i) => setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: t }]);
      if (i === texts.length - 1) { setTyping(false); if (next) setStep(next); }
    }, fast ? 0 : 450 + i * 650));
  }, []);


  const openBot = useCallback(() => {
    setOpen(true);
    if (!greeted.current) { greeted.current = true; say([cfg.teaser], "intro"); }
  }, [say, cfg.teaser]);
  useEffect(() => { openRef.current = openBot; }, [openBot]);

  useEffect(() => { listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" }); }, [msgs, typing, step]);
  useEffect(() => { if (["nome", "empresa", "whatsapp", "email"].includes(step)) inputRef.current?.focus(); }, [step]);

  const me = (text: string) => setMsgs((m) => [...m, { from: "me", text }]);

  const start = () => {
    me("Quero começar");
    if (!t0.current) { t0.current = now(); ev("form_start", { form_id: `diagnostico_${cfg.page}`, form_location: "bot" }); }
    ev("bot_step", { step: "desafio" });
    say(["Ótimo. São só algumas perguntas rápidas.", cfg.desafioAsk], "desafio");
  };
  const pickDesafio = (v: string) => { data.current.desafio = v; me(v); ev("bot_step", { step: "porte" }); say([cfg.porteAsk], "porte"); };
  const pickPorte = (v: string, label: string) => { data.current.porte = v; me(label); ev("bot_step", { step: "nome" }); say(["Anotado. Agora, como você se chama?"], "nome"); };

  const onText = (e: FormEvent) => {
    e.preventDefault();
    const v = input.trim();
    setErr("");
    if (step === "nome") {
      if (v.length < 2) return setErr("Escreva seu nome.");
      data.current.nome = v; me(v); setInput(""); ev("bot_step", { step: "empresa" });
      say([`Prazer, ${v.split(" ")[0]}! ${cfg.orgAsk}`], "empresa");
    } else if (step === "empresa") {
      if (v.length < 2) return setErr(`Escreva o nome ${cfg.orgLabel}.`);
      data.current.empresa = v; me(v); setInput(""); ev("bot_step", { step: "whatsapp" });
      say(["Qual é o seu WhatsApp com DDD? É por lá que a equipe vai combinar a conversa."], "whatsapp");
    } else if (step === "whatsapp") {
      if (!isPhone(v)) return setErr("Informe um WhatsApp com DDD, por exemplo (11) 90000-0000.");
      data.current.whatsapp = v; me(v); setInput(""); ev("bot_step", { step: "email" });
      say(["E o seu e-mail?"], "email");
    } else if (step === "email") {
      if (!isEmail(v)) return setErr("Informe um e-mail válido.");
      data.current.email = v; me(v); setInput(""); ev("bot_step", { step: "consent" });
      say(["Pronto, falta só confirmar."], "consent");
    }
  };

  const submit = async () => {
    me("Concordo, pode enviar");
    setStep("sending");
    const consent = readConsent();
    const lead: Partial<LeadInput> = {
      page: cfg.page, nome: data.current.nome, empresa: data.current.empresa, whatsapp: data.current.whatsapp, email: data.current.email,
      porte: data.current.porte, desafio: data.current.desafio, consentimento: true, consentimento_versao: CONSENT_TEXT_VERSION,
      website: "", elapsed_ms: t0.current ? now() - t0.current : 0, attribution: captureAttribution(),
      marketing_consent: Boolean(consent?.marketing), fbp: readCookie("_fbp"), fbc: readCookie("_fbc"), sinais: signals.current, form_location: "bot",
    };
    ev("form_submit_attempt", { form_id: `diagnostico_${cfg.page}`, form_location: "bot" });
    if (!site.leadsEnabled) {
      say(["Modo demonstração: a integração ainda não está ativa, então nada foi enviado. Publicada, a página leva você para a confirmação assim que o cadastro for gravado."], "done");
      return;
    }
    setTyping(true);
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
      const r = await res.json().catch(() => ({}));
      if (!res.ok || !r.ok) throw new Error(r.error || String(res.status));
      if (!r.discarded) ev("generate_lead", { form_id: `diagnostico_${cfg.page}`, form_location: "bot", event_id: r.event_id, porte: lead.porte, desafio: lead.desafio });
      try { sessionStorage.setItem("mosaico_lead_ok", cfg.page); sessionStorage.setItem(STORE, "closed"); } catch {}
      setTyping(false);
      router.push("/obrigado");
    } catch (e) {
      setTyping(false);
      ev("form_submit_error", { form_id: `diagnostico_${cfg.page}`, form_location: "bot", reason: String((e as Error).message) });
      setMsgs((m) => [...m, { from: "bot", text: "Não consegui enviar agora. Pode tentar de novo em alguns instantes?" }]);
      setStep("consent");
    }
  };

  const toForm = () => {
    ev("bot_to_form");
    close();
    const f = document.getElementById(cfg.formId);
    f?.scrollIntoView({ behavior: "smooth" });
  };
  const close = () => { setOpen(false); try { sessionStorage.setItem(STORE, "closed"); } catch {} ev("bot_close", { step }); };
  const reopen = () => { openBot(); ev("bot_open"); };

  if (!visible) return null;
  const textStep = ["nome", "empresa", "whatsapp", "email"].includes(step) && !typing;
  const desafios = suggested && cfg.desafios.includes(suggested) ? [suggested, ...cfg.desafios.filter((d) => d !== suggested)] : cfg.desafios;

  return (
    <>
      {!open && (
        <button type="button" className="botl" onClick={reopen} aria-label="Abrir assistente de diagnóstico">
          <span className="av"><Icon name="spark" size={18} /></span><span className="tx">Montar meu diagnóstico</span>
        </button>
      )}
      {open && (
        <section className="bot" role="dialog" aria-label="Assistente de diagnóstico Mosaico">
          <header>
            <span className="av"><Icon name="spark" size={18} /></span>
            <div><b>Assistente Mosaico</b><small>Leva menos de 1 minuto</small></div>
            <button type="button" className="x" onClick={close} aria-label="Fechar assistente">×</button>
          </header>
          <div className="list" ref={listRef} aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={`m ${m.from === "bot" ? "ai" : "me"}`}>{m.text}</p>)}
            {typing && <p className="m ai dots" aria-label="Digitando"><i /><i /><i /></p>}
            {!typing && step === "intro" && msgs.length > 0 && (
              <div className="opts"><button type="button" className="go" onClick={start}>Quero começar</button><button type="button" onClick={toForm}>Prefiro o formulário</button></div>
            )}
            {!typing && step === "desafio" && <div className="opts">{desafios.map((d) => <button key={d} type="button" onClick={() => pickDesafio(d)}>{d}</button>)}</div>}
            {!typing && step === "porte" && <div className="opts">{cfg.portes.map((p) => <button key={p.value} type="button" onClick={() => pickPorte(p.value, p.label)}>{p.label}</button>)}</div>}
            {!typing && step === "consent" && (
              <div className="cons2">
                <p>Ao enviar, você concorda em receber o contato da Mosaico pelo WhatsApp ou e-mail informados para tratar do diagnóstico, conforme a <Link href={site.privacyPath}>Política de Privacidade</Link>.</p>
                <div className="opts"><button type="button" className="go" onClick={submit}>Concordo, pode enviar</button></div>
              </div>
            )}
            {step === "done" && <div className="opts"><button type="button" onClick={close}>Fechar</button></div>}
          </div>
          {textStep && (
            <form className="comp" onSubmit={onText} noValidate>
              <input ref={inputRef} value={input} aria-label="Sua resposta" aria-invalid={!!err}
                type={step === "email" ? "email" : step === "whatsapp" ? "tel" : "text"}
                inputMode={step === "whatsapp" ? "tel" : step === "email" ? "email" : "text"}
                autoComplete={step === "nome" ? "name" : step === "empresa" ? "organization" : step === "whatsapp" ? "tel" : "email"}
                placeholder={step === "whatsapp" ? "(11) 90000-0000" : "Digite aqui"}
                onChange={(e) => setInput(step === "whatsapp" ? maskPhone(e.target.value) : e.target.value)} />
              <button type="submit" aria-label="Enviar resposta"><Icon name="arrow" size={18} /></button>
            </form>
          )}
          {err && <p className="berr" role="alert">{err}</p>}
        </section>
      )}
    </>
  );
}
