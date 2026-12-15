# Mosaico — Landing Pages

Landing pages comerciais da Mosaico (Martech & Growth Systems), independentes do site institucional e com a mesma identidade visual.

| Rota | Status |
| --- | --- |
| `/agencias` | Mosaico OS para agências. Pronta para validação. |
| `/empresas` | Mosaico para empresas. Próxima etapa. |
| `/obrigado` | Confirmação, exibida só após envio confirmado pelo servidor. |
| `/politica-de-privacidade` | Política de Privacidade (LGPD). Faltam dados da empresa e revisão jurídica. |
| `/api/lead` | Recebe o formulário e entrega ao webhook autorizado. |

A raiz (`/`) redireciona para `/agencias` (307). Endereço proposto: `lp.mosaicomarketing.com.br`, **ainda não configurado**.

## Stack

- Next.js 16 (App Router, Cache Components) + React 19 + TypeScript
- Tailwind CSS 4: tokens da marca em `@theme`, componentes em `@layer components` (`src/app/globals.css`)
- Sem bibliotecas de animação: as animações são CSS e React e respeitam `prefers-reduced-motion`
- Fontes Inter Tight e Inter via `next/font`, hospedadas junto com o site

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # ajuste as variáveis
npm run dev                  # http://localhost:3000/agencias
npm run build && npm start   # build de produção
npm run lint
```

Requer Node 20.9 ou mais recente.

## Estrutura

```
src/
  app/
    agencias/            página + imagem Open Graph
    obrigado/            confirmação
    politica-de-privacidade/
    api/lead/route.ts    recebimento do lead (validação, antispam, webhook, Meta CAPI)
    layout.tsx           fontes, metadados, GTM e banner de cookies
    globals.css          design system (tokens + componentes)
  components/
    agencias/            HeroOS, ChaosToggle, FlowDemo, Calculator, LeadForm (interativos)
    site/                Logo, Nav, Footer, PreviewBanner, FaqList (compartilhados entre LPs)
    tracking/            Analytics (GTM), ConsentBanner, PageTracking, ThanksTracking
    ui/Icon.tsx
  content/agencias.ts    todo o texto da página (fonte: Documento 06 v1.1)
  lib/                   site, tracking, attribution, lead, integrations/
public/brand/            logos oficiais 2026 (apenas recortados no espaço vazio)
docs/INTEGRACOES.md      eventos, payload, n8n, CRM, GTM, Meta e checklist de publicação
```

### Design system

Tokens verificados no site atual e nos logos oficiais:

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-brand` | `#FF5A1F` | laranja da interface (aprovado por Pedro em 15/12/2026) |
| `--color-brand-logo` | `#DE3400` | laranja do logotipo (somente nos arquivos do logo) |
| `--color-surface` | `#0A0A0A` | fundo escuro |
| `--color-card` | `#171717` | cartões |
| `--color-ink` / `--color-ink-muted` | `#F5F5F5` / `#A1A1AA` | texto |
| Títulos / corpo | Inter Tight 500–700 / Inter | mesma tipografia do site |

Botões laranja usam texto preto (contraste AA). As seções alternam escuro e claro.

### Testes A/B

Todo o texto está em `src/content/agencias.ts`. Para um teste, crie uma variante do objeto (ex.: `heroB`) e selecione-a na página, por rota (`/agencias/b`) ou por flag na Vercel. O evento `lp_view` já leva `page_type`; acrescente `variant` ao criar o teste.

### Cases e depoimentos

`cases` em `src/content/agencias.ts` começa vazio. Inclua somente cases com autorização documentada (fonte, período e contexto). Com a lista vazia, a página mostra apenas indicadores e demonstração.

## Modos

| Variável | Efeito |
| --- | --- |
| `NEXT_PUBLIC_SITE_MODE=preview` | faixa “Preview de validação”, painel de eventos, `noindex` e robots bloqueado |
| `NEXT_PUBLIC_SITE_MODE=production` | página final, indexável |
| `NEXT_PUBLIC_LEADS_ENABLED=false` | formulário em **modo demonstração**: valida, mostra o payload e não envia nada |
| `NEXT_PUBLIC_LEADS_ENABLED=true` | envia para `/api/lead`; sem webhook configurado a API responde 503 e nunca simula sucesso |

## Deploy na Vercel (após aprovação)

1. Importe o repositório em vercel.com → **Add New → Project** (framework detectado: Next.js).
2. Em **Settings → Environment Variables**, cadastre as variáveis de `.env.example` para *Preview* e *Production*.
3. Faça o primeiro deploy e valide pela URL `*.vercel.app` com `NEXT_PUBLIC_SITE_MODE=preview`.
4. Domínio: em **Settings → Domains**, adicione `lp.mosaicomarketing.com.br`. A Vercel indica o registro DNS (normalmente um CNAME) que precisa ser criado no provedor de DNS. **Não altere o DNS sem autorização.**
5. Para publicar: `NEXT_PUBLIC_SITE_MODE=production`, `NEXT_PUBLIC_LEADS_ENABLED=true` (após testar o webhook) e novo deploy.

Antes de publicar, siga o checklist em [`docs/INTEGRACOES.md`](docs/INTEGRACOES.md#checklist-de-publicação).
