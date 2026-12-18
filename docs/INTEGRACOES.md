# Integrações, rastreamento e pendências

Nada aqui está configurado ainda. Nenhum ID, token ou endpoint foi inventado: todos entram por variáveis de ambiente.

## Fluxo do lead

```
Formulário (navegador)
  ├─ valida campos, honeypot e tempo mínimo de preenchimento
  ├─ anexa origem: UTMs, gclid/gbraid/wbraid/fbclid/ttclid/li_fat_id, página de entrada, referenciador
  └─ POST /api/lead
        ├─ confere origem (NEXT_PUBLIC_SITE_URL), limite por IP, honeypot e tempo
        ├─ valida de novo no servidor (listas fechadas de opções)
        ├─ POST LEAD_WEBHOOK_URL  (assinado: X-Mosaico-Signature: sha256=<HMAC do corpo>)
        │     └─ n8n → Ultraqualify CRM (e o que mais o fluxo fizer)
        ├─ só se o webhook responder 2xx: { ok: true, lead_id, event_id }
        └─ depois da resposta: Meta Conversions API (Lead), se configurada e com consentimento de marketing
Navegador recebe ok → dataLayer: generate_lead (com event_id) → /obrigado
```

Se o webhook falhar, o visitante vê “Não foi possível enviar agora” e nenhuma conversão é registrada.

### Payload enviado ao webhook

```json
{
  "lead_id": "uuid",
  "event_id": "lead_<uuid>",
  "pagina": "agencias",
  "oferta": "diagnostico_demonstracao_mosaico_os",
  "nome": "…",
  "empresa": "…",
  "whatsapp": "11999990000",
  "email": "…",
  "porte": "10-20",
  "desafio": "Aprovações demoradas",
  "consentimento": true,
  "consentimento_versao": "2026-12-15",
  "consentimento_marketing_cookies": false,
  "origem": { "utm_source": "…", "utm_medium": "…", "utm_campaign": "…", "utm_content": "…", "utm_term": "…",
              "gclid": "…", "fbclid": "…", "landing_page": "/agencias", "referrer": "…", "first_seen": "ISO" },
  "recebido_em": "ISO"
}
```

### n8n (a configurar)

1. Crie um workflow com nó **Webhook** (POST, resposta “When last node finishes” ou “Immediately” com 200).
2. Valide a assinatura: calcule HMAC-SHA256 do corpo bruto com `LEAD_WEBHOOK_SECRET` e compare com `X-Mosaico-Signature`. Recuse se não bater.
3. Mapeie os campos para o **Ultraqualify CRM** (contato + oportunidade, origem, UTMs, página, dor, responsável e status). O conector e os campos do CRM precisam ser confirmados com a documentação da Ultraqualify.
4. Opcional: aviso ao comercial (WhatsApp/e-mail interno) e resposta automática ao lead.
5. Use a URL de produção do webhook em `LEAD_WEBHOOK_URL`.

Faixas aceitas em `porte` (agências): `1-9`, `10-20`, `21-30`, `31+`.

## Eventos (dataLayer)

| Evento | Quando | Parâmetros |
| --- | --- | --- |
| `lp_view` | carregou a página | `page_type`, `utm_source`, `utm_campaign` |
| `cta_click` | clique em qualquer CTA | `cta_location` (nav, hero, hero_fluxo, simulador, evidencias, faq, sticky_mobile) |
| `section_view` | 40% da seção visível | `section` |
| `flow_step_view` | etapa do fluxo aberta | `step` |
| `calculator_use` | primeiro uso do simulador | — |
| `faq_open` | pergunta aberta | `question` |
| `form_start` | primeiro foco no formulário | `form_id` |
| `form_validation_error` | validação falhou | `fields` |
| `form_submit_attempt` | envio iniciado | `form_id` |
| `form_submit_error` | servidor recusou ou falhou | `reason` |
| **`generate_lead`** | **envio confirmado pelo servidor** | `event_id`, `clientes_ativos`, `gargalo` |
| `thank_you_view` | /obrigado após envio confirmado | `page_type` |
| `consent_update` | escolha no banner de cookies | `consent_analytics`, `consent_marketing` |
| `schedule_confirmed` | reservado: agendamento confirmado, quando houver integração de agenda | — |

## Google Tag Manager

- `NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX`. Sem ele, nenhum script de terceiros carrega.
- Consent Mode v2 começa **negado** e é atualizado pelo banner. Configure as tags para respeitar o consentimento.
- **GA4**: tag de configuração + tags de evento para `generate_lead` (marcar como evento principal), `cta_click`, `form_start`.
- **Meta Pixel**: `PageView` e `Lead` no evento `generate_lead`, com **eventID = `{{DLV - event_id}}`** para deduplicar com a Conversions API.
- Google Ads (se usado): conversão no `generate_lead`.

## Meta Conversions API

Variáveis `META_PIXEL_ID`, `META_CAPI_ACCESS_TOKEN`, `META_GRAPH_API_VERSION` e, durante testes, `META_TEST_EVENT_CODE`. Envia `Lead` com e-mail, telefone (com 55) e primeiro nome em SHA-256, IP, user agent, `_fbp` e `_fbc`. Só envia quando o visitante aceitou cookies de marketing e o lead foi entregue.

## Antispam e segurança

- Honeypot (`website`) e tempo mínimo de 2,5 s: envios suspeitos são descartados em silêncio, sem conversão.
- Limite de 5 envios por IP a cada 10 minutos por instância. Em produção, adicione uma regra no Firewall da Vercel para `/api/lead`.
- Checagem de `Origin` contra `NEXT_PUBLIC_SITE_URL`.
- Credenciais apenas em variáveis de ambiente do servidor. O webhook nunca é chamado pelo navegador.
- Opcional, se houver abuso: Cloudflare Turnstile ou reCAPTCHA no formulário.

## Checklist de publicação

- [ ] Aprovação visual e de copy da LP
- [ ] Dados da empresa em `src/app/politica-de-privacidade/page.tsx` (razão social, CNPJ, endereço, e-mail do encarregado) e revisão jurídica do texto
- [ ] Webhook n8n criado, assinatura validada, gravação no Ultraqualify testada
- [ ] `NEXT_PUBLIC_LEADS_ENABLED=true` e envio real testado de ponta a ponta
- [ ] GTM publicado com GA4 e Meta Pixel respeitando o consentimento; `generate_lead` conferido no DebugView e no Gerenciador de Eventos
- [ ] Meta CAPI com `META_TEST_EVENT_CODE`, deduplicação conferida, depois remover o código de teste
- [ ] Interfaces ilustrativas substituídas por capturas autorizadas, se houver
- [ ] Cases: somente com autorização documentada
- [ ] `NEXT_PUBLIC_SITE_MODE=production`, domínio e DNS autorizados

## Planilha de leads (Google Sheets) — configuração atual
- Planilha: "Mosaico — Leads das landing pages" (Google Drive da Mosaico). Uma linha por lead, coluna `pagina` separa agências e empresas.
- Receptor: `docs/planilha-leads.gs` (Apps Script publicado como App da Web). A URL `/exec` vai em `LEAD_WEBHOOK_URL`.
- Segurança: o servidor assina o corpo com HMAC-SHA256 (`LEAD_WEBHOOK_SECRET`) e envia no parâmetro `sig`; o script recusa envios sem assinatura válida.
- GTM: `NEXT_PUBLIC_GTM_ID=GTM-MX5GWLQK` (container do site). No GTM, crie o acionador "Evento personalizado" = `generate_lead` e ligue a ele a tag da Meta (evento `Lead`) e a do GA4 (`generate_lead`). O evento só dispara após a planilha confirmar a gravação.
