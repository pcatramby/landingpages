"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { SIGNALS_EVENT, type SignalsDetail } from "./Signals";
import { bottlenecks, clientRanges, finalCta, hero } from "@/content/agencias";
import { captureAttribution, readCookie } from "@/lib/attribution";
import { CONSENT_TEXT_VERSION, digits, validateLead, type FieldErrors, type LeadInput } from "@/lib/lead";
import { site } from "@/lib/site";
import { track } from "@/lib/tracking";
import { readConsent } from "@/components/tracking/ConsentBanner";

const FORM_ID = "diagnostico_agencias";
const maskPhone = (v: string) => {
  const d = digits(v).slice(0, 11);
  if (d.length > 10) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length > 6) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  if (d.length > 2) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return d;
};

type Status = { kind: "demo" | "err"; text: string; payload?: string } | null;

export function LeadForm({ location = "final", compact = false }: { location?: "hero" | "final"; compact?: boolean }) {
  const k = `${location}_`;
  const [gargalo, setGargalo] = useState("");
  const signals = useRef<string[]>([]);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<SignalsDetail>).detail;
      signals.current = d.signals;
      if (d.gargalo) setGargalo((g) => g || d.gargalo!);
    };
    window.addEventListener(SIGNALS_EVENT, on);
    return () => window.removeEventListener(SIGNALS_EVENT, on);
  }, []);
  const router = useRouter();
  const t0 = useRef(0);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>(null);
  const [sending, setSending] = useState(false);
  const [phone, setPhone] = useState("");
  const submitted = useRef(false);

  const onFocus = () => {
    if (t0.current) return;
    t0.current = Date.now();
    track("form_start", { page_type: "agencias", form_id: FORM_ID, form_location: location });
  };

  const collect = (form: HTMLFormElement): Partial<LeadInput> => {
    const fd = new FormData(form);
    const consent = readConsent();
    return {
      page: "agencias",
      nome: String(fd.get("nome") || ""),
      empresa: String(fd.get("agencia") || ""),
      whatsapp: String(fd.get("whatsapp") || ""),
      email: String(fd.get("email") || ""),
      porte: String(fd.get("clientes") || ""),
      desafio: String(fd.get("gargalo") || ""),
      consentimento: fd.get("consentimento") === "on",
      consentimento_versao: CONSENT_TEXT_VERSION,
      website: String(fd.get("website") || ""),
      elapsed_ms: t0.current ? Date.now() - t0.current : 0,
      attribution: captureAttribution(),
      marketing_consent: Boolean(consent?.marketing),
      fbp: readCookie("_fbp"),
      fbc: readCookie("_fbc"),
      sinais: signals.current,
      form_location: location,
    };
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const lead = collect(form);
    const errs = validateLead(lead, { porte: clientRanges, desafio: bottlenecks });
    submitted.current = true;
    setErrors(errs);
    if (Object.keys(errs).length) {
      track("form_validation_error", { page_type: "agencias", form_id: FORM_ID, fields: Object.keys(errs).join(",") });
      const first = form.querySelector<HTMLElement>(`[name="${({ empresa: "agencia", porte: "clientes", desafio: "gargalo" } as Record<string, string>)[Object.keys(errs)[0]] || Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    track("form_submit_attempt", { page_type: "agencias", form_id: FORM_ID, form_location: location });

    if (!site.leadsEnabled) {
      const { nome, whatsapp, email, website, elapsed_ms, ...rest } = lead;
      void nome; void whatsapp; void email; void website; void elapsed_ms;
      setStatus({
        kind: "demo",
        text: "Modo demonstração. A integração com o CRM ainda não está configurada, então nenhum dado foi enviado e nenhuma conversão foi registrada. Com a integração ativa, a confirmação aparece somente depois que o servidor confirma o recebimento. Dados que seriam enviados (contatos ocultos):",
        payload: JSON.stringify({ ...rest, nome: "•••", whatsapp: "•••", email: "•••" }, null, 2),
      });
      return;
    }

    setSending(true); setStatus(null);
    try {
      const res = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.fields) setErrors(data.fields);
        throw new Error(data.error || String(res.status));
      }
      if (!data.discarded) {
        track("generate_lead", { page_type: "agencias", form_id: FORM_ID, form_location: location, event_id: data.event_id, clientes_ativos: lead.porte, gargalo: lead.desafio });
      }
      try { sessionStorage.setItem("mosaico_lead_ok", "agencias"); } catch {}
      router.push("/obrigado");
    } catch (err) {
      track("form_submit_error", { page_type: "agencias", form_id: FORM_ID, reason: String((err as Error).message) });
      setStatus({ kind: "err", text: "Não foi possível enviar agora. Tente novamente em alguns instantes." });
    } finally { setSending(false); }
  };

  const recheck = (form: HTMLFormElement | null) => {
    if (submitted.current && form) setErrors(validateLead(collect(form), { porte: clientRanges, desafio: bottlenecks }));
  };
  const bad = (k: keyof FieldErrors) => (errors[k] ? "f bad" : "f");

  return (
    <form id={`${location}Form`} className={compact ? "compact" : undefined} noValidate onSubmit={onSubmit} onFocus={onFocus} onChange={(e) => recheck(e.currentTarget)}>
      <div className={bad("nome")}><label htmlFor={k + "f_nome"}>Nome</label><input id={k + "f_nome"} name="nome" autoComplete="name" aria-invalid={!!errors.nome} /><div className="er">{errors.nome}</div></div>
      <div className={bad("empresa")}><label htmlFor={k + "f_agencia"}>Nome da agência</label><input id={k + "f_agencia"} name="agencia" autoComplete="organization" aria-invalid={!!errors.empresa} /><div className="er">{errors.empresa}</div></div>
      <div className={bad("whatsapp")}><label htmlFor={k + "f_whats"}>WhatsApp</label><input id={k + "f_whats"} name="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="(11) 90000-0000" value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} aria-invalid={!!errors.whatsapp} /><div className="er">{errors.whatsapp}</div></div>
      <div className={bad("email")}><label htmlFor={k + "f_email"}>E-mail</label><input id={k + "f_email"} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} /><div className="er">{errors.email}</div></div>
      {compact ? (
        <div className={bad("porte")}>
          <label htmlFor={k + "f_cli"}>Clientes ativos</label>
          <select id={k + "f_cli"} name="clientes" defaultValue="" aria-invalid={!!errors.porte}>
            <option value="">Selecione</option>
            {clientRanges.map((r) => <option key={r} value={r}>{r.replace("-", "–")} clientes</option>)}
          </select>
          <div className="er">{errors.porte}</div>
        </div>
      ) : (
        <div className={`${bad("porte")} full`} role="radiogroup" aria-labelledby={k + "l_cli"}>
          <label id={k + "l_cli"}>Clientes ativos</label>
          <div className="seg">{clientRanges.map((r) => <label key={r}><input type="radio" name="clientes" value={r} /><span>{r.replace("-", "–")}</span></label>)}</div>
          <div className="er">{errors.porte}</div>
        </div>
      )}
      <div className={compact ? bad("desafio") : `${bad("desafio")} full`}>
        <label htmlFor={k + "f_gargalo"}>{compact ? "Principal gargalo" : "Principal gargalo operacional"}</label>
        <select id={k + "f_gargalo"} name="gargalo" value={gargalo} onChange={(e) => setGargalo(e.target.value)} aria-invalid={!!errors.desafio}>
          <option value="">Selecione</option>
          {bottlenecks.map((b) => <option key={b}>{b}</option>)}
        </select>
        <div className="er">{errors.desafio}</div>
      </div>
      <div className="hp" aria-hidden="true"><label htmlFor={k + "f_site"}>Site</label><input id={k + "f_site"} name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className={`${bad("consentimento")} full`}>
        <label className="cons"><input type="checkbox" id={k + "f_cons"} name="consentimento" /><span>Concordo em receber o contato da Mosaico pelo WhatsApp ou e-mail informados para tratar do diagnóstico, conforme a <Link href={site.privacyPath}>Política de Privacidade</Link>.</span></label>
        <div className="er">{errors.consentimento}</div>
      </div>
      <div className="full"><button className="btn" type="submit" disabled={sending}>{sending ? "Enviando…" : compact ? hero.cta : finalCta.submit}</button></div>
      {!compact && <p className="priv full">Seus dados são usados apenas para este contato. Você pode pedir a exclusão a qualquer momento.</p>}
      {status && (
        <div className={`msg show ${status.kind}`} role="status">
          {status.kind === "demo" && <b>Modo demonstração. </b>}
          {status.kind === "demo" ? status.text.replace("Modo demonstração. ", "") : status.text}
          {status.payload && <pre>{status.payload}</pre>}
        </div>
      )}
    </form>
  );
}
