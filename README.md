# JusCash Dash

> Dashboard interno de performance de campanhas e funil de vendas da JusCash — visualização centralizada de dados de mídia paga, CRM e análise estratégica de conversão.

![Comparativo Campanhas](docs/testetécnico/DadosCampanhasTodosMeses-ExcelxDash.png)

---

## Sobre

A **JusCash** é uma fintech especializada em antecipação de créditos judiciais de baixo valor para advogados — um mercado ainda pouco explorado pelas grandes empresas do setor. Fundada em 2020, opera com foco em autonomia financeira para advogados autônomos e pequenos escritórios em todo o Brasil.

O JusCash Dash nasceu da necessidade de **centralizar dados fragmentados**: campanhas de mídia paga (Google e Meta Ads), dados de funil do CRM Ploomes e análises de performance ficavam em abas separadas de Excel — sem visão cruzada, sem diagnóstico em tempo real.

O dashboard responde 3 perguntas estratégicas do time de marketing:
1. **Funil por canal** — qual origem gera mais leads qualificados e ganhos?
2. **Diagnóstico de anomalias** — por que março teve o maior volume mas o pior resultado em ganhos?
3. **Dados complementares** — o que ainda falta para uma análise mais precisa?

**Usuários:** Gestor de Marketing, CEO, Analistas de Performance — acesso restrito via autenticação corporativa.

---

## Features

### Autenticação
- Login com email/senha via **Supabase Auth**
- Sessão persistida com cookies SSR (`@supabase/ssr`)
- Middleware de rota: `/dashboard` exige sessão ativa; redireciona para `/auth/login` se não autenticado
- Página de login com animação Framer Motion, glassmorphism e indicador de carregamento

### Dashboard de Performance
Três dimensões de filtro cruzado: **Mês** (Jan–Abr 2026), **Plataforma** (Meta Ads / Google Ads) e **Origem** (7 canais do CRM) — todos os cards e gráficos atualizam simultaneamente.

**KPIs Funil (5 cards):**
| Card | Métrica | Indicador RAG |
|------|---------|--------------|
| Leads | Volume total no período | — |
| MQLs | % dos Leads (advogados qualificados) | verde ≥60%, amarelo ≥45% |
| Processos Enviados | % dos MQLs | verde ≥78%, amarelo ≥60% |
| Propostas | % dos Processos | verde ≥25%, amarelo ≥15% |
| Ganhos | % das Propostas | verde ≥70%, amarelo ≥50% |

**KPIs Financeiros (5 cards):** R$ Investido · CPC · CPL · CPMql · CAC — calculados via dados reais de campanhas (Meta + Google Ads).

**KPIs Alcance (3 cards):** Impressões · Cliques · CTR com thresholds (verde ≥2%, amarelo ≥1%).

Todos os cards de mês específico exibem **variação vs mês anterior** (seta verde/vermelha).

### Gráficos Interativos (Chart.js 4.5)
| Gráfico | Tipo | O que mostra |
|---------|------|-------------|
| Volume por Canal | Barra horizontal empilhada | Leads → MQLs → Processos → Propostas → Ganhos por origem |
| Conversão por Canal | Barra horizontal | Taxa Lead→Ganho por canal (ordenado) |
| Evolução Mensal | Barras + linha | Leads e MQLs por mês + % Lead→Ganho |
| Taxas por Etapa | Linha (3 séries) | Lead→MQL · MQL→Processo · Proposta→Ganho por mês |
| Investimento | Barras empilhadas + linhas | R$ Meta + Google · CPL e CPMql por mês |
| CPL vs CPMql | Linha (4 séries) | Custo por lead e por MQL: Meta vs Google |

Todos suportam escala logarítmica (toggle no gráfico de origem).

### Heatmap de Mix de Canais
Tabela de participação percentual de cada origem por mês (Jan/Fev/Mar), com intensidade de cor proporcional ao peso do canal. Inclui análise matemática de **efeito-mix vs efeito-qualidade**: decompõe por que março teve menos ganhos que fevereiro mesmo com maior volume.

### Tabela de Campanhas
- 40+ campanhas de Meta Ads e Google Ads (Jan–Abr 2026)
- Colunas: Mês, Status, Plataforma, Campanha, Impressões, CPC, Cliques, CTR, Leads, CPL, MQLs, CPMql, % MQL, Custo
- Ordenação clicável em qualquer coluna (asc/desc)
- 4 colunas esquerda com sticky scroll horizontal + linha de totais fixada no rodapé

### Aba Análise Estratégica
- **Q1 — Funil por Canal:** tabela com % Advogado, % Processo, % Proposta e % Ganho — ordenada por conversão final
- **Q2 — Diagnóstico de Março:** 3 hipóteses com evidências (H1: diluição de qualidade Meta; H2: lag temporal; H3: Performance Max)
- **Q3 — Dados Adicionais:** 5 gaps analíticos identificados e priorizados por impacto

---

## Domínio de Negócio

### Funil de Vendas

```
Lead ──► MQL (Advogado) ──► Processo Enviado ──► Proposta ──► Ganho
         (qualificação)      (comercial)          (análise)    (transação)
```

| Etapa | Definição |
|-------|-----------|
| **Lead** | Qualquer contato captado (form, anúncio, WhatsApp) |
| **MQL** | Lead qualificado como advogado — critério de qualificação do funil JusCash |
| **Processo Enviado** | Advogado enviou o processo jurídico para análise |
| **Proposta** | JusCash fez proposta de compra do crédito |
| **Ganho** | Transação concluída — crédito antecipado |

### Canais de Origem (CRM Ploomes)

| Canal | Leads | % Lead→Ganho | Custo de mídia |
|-------|-------|-------------|----------------|
| Busca Paga (Meta+Google) | 5.246 | 1,1% | Alto |
| Contato Direto | 865 | 13,3% | Zero |
| Recompra | 351 | 24,5% | Zero |
| Contato reativo de lead | 385 | 5,5% | Zero |
| Contato ativo | 372 | 3,5% | Zero |
| Busca Orgânica | 300 | 4,0% | Baixo |
| Reanálise Proativa | 392 | 1,3% | Zero |

O CRM registra a origem em dois campos: coluna 92 "Origem compilada" (agrupado: "Busca Paga") e coluna 113 "Origem abertura" (detalhado: "Busca Paga | google" / "Busca Paga | Facebook").

### Dados do Período (Jan–Abr 2026)

| Mês | Leads | MQLs | Ganhos | Taxa Lead→Ganho |
|-----|-------|------|--------|----------------|
| Janeiro/26 | 2.077 | 1.355 | 96 | 4,6% |
| Fevereiro/26 | 2.434 | 1.554 | 160 | 6,6% |
| Março/26 | 3.617 | 1.922 | 124 | 3,4% |
| Abril/26* | 502 | 209 | 0 | — |
| **Total** | **8.630** | **5.040** | **380** | **4,4%** |

*Abril com dados parciais — período ainda em andamento.

---

## Stack

| Tecnologia | Versão | Papel |
|-----------|--------|-------|
| Next.js | 14.x | Framework — App Router, SSR, middleware |
| React | 18.3 | UI — componentes funcionais com hooks |
| TypeScript | strict | Tipagem estática em todo o projeto |
| Tailwind CSS | 4.x | Utilitários CSS e layout responsivo |
| Supabase | 2.x | Auth (email/senha) + PostgreSQL (futuro) |
| @supabase/ssr | 0.10 | Cookies SSR para auth no App Router |
| Chart.js | 4.5 | Gráficos (carregado via CDN, não bundle) |
| Framer Motion | 12.x | Animações da página de login |

---

## Arquitetura

```
src/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Homepage → /auth/login
│   ├── auth/login/page.tsx     # Login → <LoginPageFlow>
│   └── dashboard/page.tsx      # Protegida → <JusCashDashboard>
│
├── components/
│   ├── login-page-flow.tsx     # Página de login (hero + form + auth)
│   └── dashboard/
│       └── juscash-dashboard.tsx  # Componente principal do dashboard
│
├── hooks/
│   └── useAuth.ts              # Sessão Supabase + signOut + redirect
│
├── lib/
│   ├── supabase.ts             # createBrowserSupabaseClient
│   ├── supabase-server.ts      # createServerSupabaseClient (RSC)
│   └── dashboard-data.ts       # Fonte única de dados e helpers
│
└── types/index.ts              # Tipos TypeScript do domínio

middleware.ts                   # Auth check em /dashboard (SSR)
```

### Camadas de Dados

```
CRM Ploomes (Excel) + Meta/Google Ads
    ↓ docs/read_excel.py (extração com openpyxl)
    ↓
src/lib/dashboard-data.ts — fonte única
    ├── FUNIL_AGG         — funil agregado: mês × plataforma
    ├── ORIGENS_AGG       — funil por canal: mês × origem
    ├── CANAIS_CRM        — taxas consolidadas Jan–Abr por canal
    ├── CAMPANHAS         — 40+ campanhas individuais
    ├── CAMP_BY_MES       — totais financeiros: mês × plataforma
    ├── TOP_KW / TOP_KW_BY_MES      — keywords Google Ads
    └── TOP_GRUPOS / TOP_GRUPOS_BY_MES  — audiências Meta Ads
```

### Fluxo de Autenticação

```
/dashboard request
    ↓
middleware.ts (SSR) — verifica cookie Supabase
    ├── sem sessão → redirect /auth/login
    └── com sessão → dashboard/page.tsx
                          ↓
                    useAuth() — verifica sessão no browser
                          ↓
                    <JusCashDashboard user={user} onSignOut={signOut} />
```

---

## Pré-requisitos

- Node.js ≥ 18
- npm ≥ 9
- Conta no [Supabase](https://supabase.com) com projeto criado
- Usuário criado em Supabase Auth > Users

---

## Setup

```bash
# 1. Clonar o repositório
git clone https://github.com/seu-usuario/juscash.git
cd juscash

# 2. Instalar dependências
npm install

# 3. Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com as credenciais do Supabase

# 4. Rodar em desenvolvimento
npm run dev
```

Abrir `http://localhost:3000` — será redirecionado para `/auth/login`.

---

## Variáveis de Ambiente

| Variável | Descrição | Obrigatória |
|----------|-----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase | Sim |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anônima pública do Supabase | Sim |

As chaves estão em: **Supabase Dashboard → Project Settings → API**.

---

## Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (hot-reload) |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção (requer build) |
| `npm run lint` | ESLint com regras Next.js |

---

## Decisões Técnicas

**Chart.js via CDN em vez de bundle**
Evita ~200KB no bundle inicial. O estado `chartReady` + `useCallback` + `useEffect([chartReady, initCharts, activeTab])` controla o ciclo de vida: gráficos re-inicializam quando o tab "Dashboard" fica ativo após troca de aba, e re-renderizam quando filtros mudam.

**Dados estáticos em `dashboard-data.ts`**
O período coberto (Jan–Abr 2026) é fixo. Dados extraídos manualmente do CRM via `docs/read_excel.py` e embarcados no código. Elimina latência de rede e simplifica o setup — o dashboard é um snapshot analítico, não painel operacional em tempo real.

**Middleware SSR + hook client-side**
Proteção dupla: middleware bloqueia no servidor (sem flash de conteúdo); `useAuth` gerencia o ciclo de vida da sessão no browser após login/logout.

---

## Deploy

Configurado para **Vercel** (`.vercel/project.json` presente).

```bash
npx vercel
```

Configurar as variáveis de ambiente em: **Vercel → Project Settings → Environment Variables**.

---

## Roadmap

- [ ] Conexão em tempo real com Supabase (substituir dados estáticos)
- [ ] Integração com Meta Ads API e Google Ads API
- [ ] Exportação de relatórios em PDF/Excel
- [ ] Alertas automáticos (CPL subiu >15%)
- [ ] Multi-usuário com permissões por perfil

---

*JusCash Dashboard · Jan–Abr 2026 · Fonte: CRM Ploomes + Meta Ads + Google Ads*

---

## Quick Start

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Conta Supabase

### Setup Local

1. **Clone ou abra o repositório:**
```bash
cd juscash
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure variáveis de ambiente:**
```bash
cp .env.example .env.local
```

Edite `.env.local` com suas credenciais Supabase:
```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

4. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📦 Stack

- **Frontend:** Next.js 14 (App Router) + React 18 + TypeScript
- **Estilização:** Tailwind CSS 4 + shadcn/ui
- **Backend/API:** Next.js API Routes (Server Components)
- **Banco de Dados:** Supabase (PostgreSQL)
- **Autenticação:** Supabase Auth

## 📁 Estrutura de Pastas

```
/src
  /app            — rotas e layouts (App Router)
  /components     — componentes React reutilizáveis
    /ui           — componentes shadcn/ui
  /lib            — utilitários, helpers, Supabase client
  /types          — tipos TypeScript
  /hooks          — custom React hooks
  /services       — lógica de negócio e API
/public           — assets estáticos
/docs             — documentação
```

## 📋 Scripts

```bash
npm run dev       # Inicia servidor de desenvolvimento
npm run build     # Faz build de produção
npm run start     # Inicia servidor de produção
npm run lint      # Roda linter
```

## 🎨 Convenções

- **TypeScript:** Strict mode (ativado conforme projeto avança)
- **Componentes:** Arrow functions, Server Components por padrão
- **Estilos:** Tailwind CSS (sem CSS modules)
- **Nomes:** kebab-case para arquivos, português para variáveis de domínio
- **Estrutura:** Um componente por arquivo

## 📚 Documentação

- **PRD Completo:** [docs/PRD.md](docs/PRD.md)
- **Plano de Execução:** [docs/PLAN.md](docs/PLAN.md)
- **Convenções:** [CLAUDE.md](CLAUDE.md)

## 🔐 Supabase Setup

1. Crie um projeto no [Supabase](https://supabase.com)
2. Copie `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` 
3. Cole em `.env.local`
4. No próximo milestone (M2), configuraremos as tabelas de auth

## 🚀 Próximos Passos

- **M2:** Autenticação com Supabase (login/signup)
- **M3:** ETL para importação de dados
- **M4:** Dashboard principal (funil por canal)
- **M5:** Análise diagnóstica (março)
- **M6:** Filtros e relatórios

## 📞 Suporte

Para dúvidas ou problemas, consulte:
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Status:** ✅ M1 Concluído | v1.0-alpha
