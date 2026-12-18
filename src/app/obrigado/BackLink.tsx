"use client";
import { useRouter } from "next/navigation";

/** Volta para a LP de origem do envio (agências ou empresas). */
export function BackLink() {
  const router = useRouter();
  return (
    <a className="btn ghost" href="/agencias" onClick={(e) => {
      try {
        const r = new URL(document.referrer);
        if (r.origin === location.origin && r.pathname.startsWith("/empresas")) { e.preventDefault(); router.push("/empresas"); }
      } catch {}
    }}>Voltar à página</a>
  );
}
