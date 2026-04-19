# JusCash Dash — Plano de Execução

**Status:** 🚀 M1 Concluído | Iniciando M2  
**Data de Criação:** 2026-04-15  
**Última Atualização:** 2026-04-16  
**Versão:** 1.0

---

## 📊 Visão Geral

Plano de desenvolvimento do JusCash Dash — dashboard de performance de campanhas e funil de vendas. Organizado em **8 milestones** incrementais, do setup até deploy em produção.

**Objetivos Principais:**
1. Centralizar dados de campanha (Mídia Paga + Funil) em um único dashboard
2. Responder as 3 perguntas do PRD (Funil por canal, Diagnóstico março, Dados adicionais)
3. Oferecer UX elegante e moderna com dashboards fluidos
4. Multi-usuário com autenticação e RLS

---

## 🎯 Milestones

### M1: Setup & Infraestrutura ✅
**Branch:** `setup/next-supabase-init`  
**Objetivo:** Scaffolding completo do projeto com stack configurado

**Entregas:**
- [x] Inicializar Next.js 14 (App Router) com TypeScript strict
- [x] Instalar e configurar Tailwind CSS + shadcn/ui
- [x] Configurar variáveis de ambiente (.env.local, .env.example)
- [x] Criar estrutura de pastas `/src/{app,components,lib,types,hooks,services}`
- [x] Instalar e configurar Supabase client (lib/supabase.ts)
- [x] Criar layout root com design system base
- [x] Testes: `npm run dev` funciona, build sem erros
- [x] README com instruções de setup local

**Commits:**
```
init: scaffold Next.js 14 com Tailwind + shadcn/ui
feat: configurar Supabase client e variáveis de ambiente
style: criar layout root com design tokens
```

**Verifica Antes de Fechar:**
- [x] `npm run dev` roda sem erros
- [x] `npm run build` compila com sucesso
- [x] Estrutura de pastas segue CLAUDE.md

---

### M2: Autenticação & Multi-usuário
**Branch:** `feat/auth-supabase`  
**Objetivo:** Sistema de login, roles e RLS configurado

**Entregas:**
- [ ] Criar tabelas Supabase: `users`, `user_roles`, `teams`
- [ ] Implementar RLS (Row Level Security) no Supabase
- [ ] Criar página de login (`/auth/login`)
- [ ] Criar página de signup (`/auth/signup`)
- [ ] Implementar logout e sessão de usuário
- [ ] Criar middleware de autenticação (`lib/auth-middleware.ts`)
- [ ] Tela de dashboard protegida (redirect se não autenticado)
- [ ] Testes: Login → Dashboard → Logout fluxo completo

**Commits:**
```
feat: criar tabelas Supabase para autenticação e RLS
feat: implementar páginas de auth (login/signup)
feat: criar middleware de autenticação
feat: setup de sessão de usuário
```

**Verifica Antes de Fechar:**
- [ ] Login funciona com credenciais corretas
- [ ] Redirect automático ao não autenticado
- [ ] Logout limpa sessão
- [ ] Múltiplos usuários podem existir

---

### M3: Data Pipeline & ETL
**Branch:** `feat/data-pipeline`  
**Objetivo:** Importar e validar dados dos Excel no Supabase

**Entregas:**
- [ ] Criar tabelas Supabase: `leads`, `campanhas`, `midia_paga`, `funil_dados`
- [ ] Implementar parser para Excel (Dados Mídia Paga)
- [ ] Implementar parser para Excel (Dados Funil)
- [ ] Validar integridade dos dados importados
- [ ] Criar endpoint POST `/api/data/import` para upload
- [ ] Criar script de seed com dados de exemplo (mockados)
- [ ] Implementar histórico de importações
- [ ] Testes: importação sem erros, dados validados, duplicatas evitadas

**Commits:**
```
feat: criar tabelas para dados de campanha no Supabase
feat: implementar ETL para Mídia Paga e Funil
feat: criar endpoint de importação de dados
feat: adicionar validação e tratamento de erros
```

**Verifica Antes de Fechar:**
- [ ] Dados exemplo importados corretamente
- [ ] Validação rejeita dados inválidos
- [ ] Histórico de importações registrado
- [ ] Queries do banco estão otimizadas

---

### M4: Dashboard Principal — Funil por Canal
**Branch:** `feat/dashboard-funnel`  
**Objetivo:** Responder pergunta #1 do PRD: Funil consolidado por canal de origem

**Entregas:**
- [ ] Criar página `/dashboard` (homepage pós-login)
- [ ] Componente de métricas principais (cards com KPIs)
- [ ] Tabela: Funil por Canal (volume leads, % MQL, % processo, % proposta, % ganho)
- [ ] Gráfico de funil (stacked bar chart)
- [ ] Identifique melhor e pior canal em cada etapa
- [ ] Integrar com skill `data-visualization` (gráficos)
- [ ] Design elegante: espaçamento, cores, tipografia (Apple/Pipefy-like)
- [ ] Testes: todos os canais aparecem, cálculos corretos

**Commits:**
```
feat: criar página de dashboard principal
feat: implementar visualização de funil por canal
feat: adicionar métricas e KPIs
feat: integrar gráficos com data-visualization skill
```

**Verifica Antes de Fechar:**
- [ ] Funil por canal está correto (validar manualmente)
- [ ] Melhor/pior canal identificados
- [ ] Design alinhado com identidade visual
- [ ] Performance aceitável (< 3s load)

---

### M5: Dashboard de Performance — Diagnóstico Março
**Branch:** `feat/dashboard-diagnostics`  
**Objetivo:** Responder pergunta #2 do PRD: Diagnóstico de março + 3+ hipóteses

**Entregas:**
- [ ] Criar página `/dashboard/diagnostics`
- [ ] Seção: "Março — Análise de Performance"
- [ ] Visualização: Volume leads vs. MQLs vs. Ganhos por mês
- [ ] Hipótese 1: Qualidade dos leads (taxa de conversão por canal)
- [ ] Hipótese 2: Timing/sazonalidade (leads por semana)
- [ ] Hipótese 3: Performance por origem específica
- [ ] Tabela de origem detalhada com dados de março
- [ ] Gráficos comparativos (março vs. média)
- [ ] Seção: "Dados Adicionais Desejados" (resposta pergunta #3)
- [ ] Testes: hipóteses validadas contra dados reais

**Commits:**
```
feat: criar dashboard de diagnóstico
feat: implementar análise de março
feat: adicionar hipóteses de performance
feat: visualizar dados adicionais desejados
```

**Verifica Antes de Fechar:**
- [ ] 3+ hipóteses claramente formuladas
- [ ] Cada hipótese tem dados de suporte
- [ ] Recomendações para próximos passos
- [ ] Gráficos comparativos legíveis

---

### M6: Filtros, Busca & Relatórios
**Branch:** `feat/filters-reports`  
**Objetivo:** Adicionar capacidades de filtro, busca e exportação

**Entregas:**
- [ ] Componente de filtros (por data, canal, origem, campanha)
- [ ] Implementar filtros no dashboard principal
- [ ] Componente de busca (procurar por lead, campanha)
- [ ] Endpoint `/api/leads/search` com full-text search
- [ ] Função de exportação para CSV (relatórios)
- [ ] Criar página `/dashboard/reports` com templates
- [ ] Gerar relatório de funil em PDF
- [ ] Testes: filtros aplicam corretamente, busca retorna resultados

**Commits:**
```
feat: adicionar filtros ao dashboard
feat: implementar busca de leads e campanhas
feat: criar funcionalidade de exportação CSV/PDF
feat: adicionar página de relatórios
```

**Verifica Antes de Fechar:**
- [ ] Filtros funcionam em combinação
- [ ] Busca rápida e precisa
- [ ] Exportação preserva formatação
- [ ] Performance com grandes datasets

---

### M7: Chat & Kanban (Features Auxiliares)
**Branch:** `feat/chat-kanban`  
**Objetivo:** Adicionar comunicação e gestão de tarefas

**Entregas:**
- [ ] Criar tabelas Supabase: `messages`, `conversations`, `tasks`, `task_status`
- [ ] Implementar componente de chat (real-time com Supabase)
- [ ] Página `/dashboard/messages` para conversas
- [ ] Implementar notificações de mensagens
- [ ] Criar Kanban board (`/dashboard/tasks`)
- [ ] Drag-and-drop para movimentar tasks entre status
- [ ] Integração com skill `build-dashboard` (layout)
- [ ] Testes: chat funciona, kanban permite reordenação

**Commits:**
```
feat: implementar sistema de chat/mensagens
feat: criar Kanban board para task management
feat: adicionar real-time updates com Supabase
```

**Verifica Antes de Fechar:**
- [ ] Chat envia/recebe mensagens
- [ ] Kanban permite drag-and-drop
- [ ] Notificações funcionam
- [ ] Real-time updates aparecem sem refresh

---

### M8: Testes, Otimização & Deploy
**Branch:** `release/v1.0`  
**Objetivo:** QA completo, otimização e deploy em produção

**Entregas:**
- [ ] Escrever testes unitários (componentes críticos)
- [ ] Testes de integração (fluxos principais)
- [ ] Testes E2E (login → dashboard → export)
- [ ] Audit de performance (Lighthouse, Web Vitals)
- [ ] Otimização de imagens e bundle size
- [ ] Revisar RLS do Supabase (segurança)
- [ ] Configurar variáveis de produção
- [ ] Setup de CI/CD (GitHub Actions)
- [ ] Deploy em Vercel ou plataforma equivalente
- [ ] Monitoramento (erro logs, analytics)
- [ ] Documentação de API (`/docs/API.md`)
- [ ] Runbook de operações (`/docs/OPERATIONS.md`)

**Commits:**
```
test: adicionar testes unitários e integração
perf: otimizar bundle e imagens
chore: configurar CI/CD com GitHub Actions
docs: documentação de API e operações
release: v1.0 - Deploy em produção
```

**Verifica Antes de Fechar:**
- [ ] Todos os testes passam (`npm test`)
- [ ] Build otimizado (< 500KB gzipped)
- [ ] Lighthouse score > 90
- [ ] RLS testado e seguro
- [ ] Deploy automático funciona
- [ ] Monitoring ativo

---

## 📈 Timeline Sugerida

| Milestone | Duração | Data Fim | Status | Prioridade |
|-----------|---------|----------|--------|-----------|
| M1 | 2-3 dias | 2026-04-16 | ✅ Concluído | 🔴 Critical |
| M2 | 3-4 dias | 2026-04-20 | ⏳ Próxima | 🔴 Critical |
| M3 | 4-5 dias | 2026-04-25 | ⏳ Planejada | 🔴 Critical |
| M4 | 3-4 dias | 2026-04-29 | ⏳ Planejada | 🔴 Critical |
| M5 | 3-4 dias | 2026-05-03 | ⏳ Planejada | 🟠 High |
| M6 | 2-3 dias | 2026-05-06 | ⏳ Planejada | 🟠 High |
| M7 | 2-3 dias | 2026-05-09 | ⏳ Planejada | 🟡 Medium |
| M8 | 3-4 dias | 2026-05-13 | ⏳ Planejada | 🔴 Critical |

**Total:** ~25 dias | **Progresso:** 1/8 (12.5%)

---

## 🚀 Deploy Strategy

### Staging
- Deploy cada milestone em staging (Vercel preview)
- QA valida funcionando
- Feedback incorporado

### Production
- Após M8 (testes + otimização)
- Zero-downtime deployment
- Rollback plan em caso de falhas
- Monitoring 24/7

### Post-Launch
- Coleta de feedback dos usuários
- Iterações rápidas para bugs
- Roadmap v1.1+ com melhorias

---

## 📋 Checklist Global

- [ ] Todos os commits seguem padrão (`type: descrição`)
- [ ] TypeScript strict sem `any`
- [ ] Componentes usam shadcn/ui
- [ ] Variáveis de domínio em português
- [ ] Design alinhado com identidade visual
- [ ] RLS configurado e testado
- [ ] Performance auditada
- [ ] Documentação completa
- [ ] Ready para produção

---

## 🔗 Referências

- **PRD Completo:** [docs/PRD.md](PRD.md)
- **Convenções:** [CLAUDE.md](../CLAUDE.md)
- **Skills Úteis:**
  - `build-dashboard` — estruturar dashboards
  - `data-visualization` — gráficos e visualizações
  - `statistical-analysis` — análise de dados
  - `design-system` — design system Tailwind

---

**Próximo Passo:** Começar M1 (Setup & Infraestrutura)
