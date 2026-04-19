# PROJECT ARCHITECTURE: JusCash Dash

## 1. CONTEXT & PROBLEM

Empresa não tem um dashboard que centraliza os dados. Os dados do crm, dados da campanha, legenda dos dados, estão todos em abas diferentes mas no mesmo Excel.

### Contexto

#### A JUSCASH
A JusCash foi criada para trazer mais estabilidade financeira e impulsionar o crescimento profissional dos advogados. É uma empresa voltada à compra de créditos judiciais de baixo valor, com atuação nacional. Foi aberta em 2020, mas atua com mais força a partir de 2022.

O mercado é relativamente novo quando se fala de créditos de baixo valor, pois as demais empresas costumam comprar somente grandes créditos (acima de R$ 50.000, às vezes acima de R$ 200.000).

O cliente-alvo é um advogado, normalmente autônomo, mas que também pode ter um pequeno/médio escritório e precisa reforçar o seu caixa por diversos motivos — como pagar contas do dia a dia, investir na expansão do escritório, comprar algum bem específico ou pagar por algum tratamento de saúde.

Apesar de atender fundamentalmente os advogados, a JusCash também pode antecipar créditos do autor dos processos, o que geralmente ocorre através do próprio advogado.

#### O MERCADO E NOSSOS DADOS
Existem aproximadamente 1,5 milhão de advogados no Brasil, sendo cerca de 70% autônomos (aproximadamente 1 milhão).

No funil da JusCash, já foram atendidos cerca de 15 mil advogados, e aproximadamente 1.200 deles já realizaram pelo menos 1 transação.

A base de leads e clientes é classificada da seguinte forma:
- **Prospects**: leads sem transações. Podem ser advogados novos, que nunca entraram em contato, ou leads da base que já tiveram algum contato mas ainda não realizaram nenhuma transação.
- **Cliente novo**: cliente que realiza sua primeira transação.
- **Cliente da base**: cliente que transaciona a partir da segunda vez. Alguns fazem apenas uma transação e não retornam; outros transacionam de forma recorrente.

#### CANAIS DE AQUISIÇÃO ATUAIS

Canais de aquisição de prospects (em ordem de relevância):
1. **Tráfego pago** — Campanhas no Google e Meta
2. **Busca orgânica** — Tráfego orgânico direcionado ao site, frequentemente para conteúdos de blog
3. **Nutrição de prospects** — Ações de e-mail e WhatsApp
4. **Social** — Conteúdos autorais no Facebook, Instagram e LinkedIn
5. **Reanálise proativa** — Reanálise de processos anteriormente negados, visando obter aprovação
6. **Prospecção ativa** — Construção de listas e abordagem direta para prospecção

Canais de aquisição de clientes da base:
1. **Relacionamento com a base de clientes** — Ações de relacionamento
2. **Recompra** — Quando o cliente busca proativamente a JusCash para enviar um novo processo
3. **Reanálise proativa** — Reanálise de processos negados visando obter aprovação

Atualmente usamos como critério de qualificação para MQL o "Lead Advogado". Em anexo consta o manual de origens para entendimento da base de dados do funil de vendas (Ploomes).

#### Bases de dados

São fornecidas duas bases de dados no Excel anexo:

**Dados Mídia Paga FA e GA — 01/26 a 03/26**
Desempenho por campanha (Google Ads e Meta Ads): Plataforma, Campanha, Impressões, Cliques, $ Clique, Leads, $ Lead, MQLs, $ MQL, % MQLs e Custo.

**Dados de Funil — 01/01/26 a 06/04/26**
Dados em nível de lead individual: origem, canal, campanha, se é advogado, se enviou processo, se recebeu proposta, se teve ganho e datas de cada etapa do funil.

---

## 2. PROPOSED SOLUTION

O JusCash Dash centraliza todas as informações de performance de campanha. Visão por funil e canal de origem. Faz diagnósticos e insights sobre hipóteses de performance.

### Perguntas que serão respondidas pelo sistema:

#### 1. Funil por canal de origem
Com base nas duas bases fornecidas, construa uma visão consolidada do funil por canal de origem. Para cada canal, calcule: volume de leads, % MQLs, % com processo, % com proposta e % ganhos. Identifique qual canal tem o melhor e o pior desempenho em cada etapa.

#### 2. Diagnóstico de março
Março teve o maior volume de leads e MQLs do período, mas o pior resultado em ganhos. Usando as duas bases, levante pelo menos 3 hipóteses que expliquem esse resultado. Para cada hipótese, indique: qual dado você usou para chegar a ela e o que investigaria a seguir para confirmá-la ou descartá-la. Com base nessa análise, construa um dashboard que você, com o time de marketing, abra toda segunda-feira para decidir onde otimizar os canais de busca paga. O dashboard deve cruzar dados de mídia paga e funil. Explique: qual a lógica de leitura que você criou e o que faltou nos dados para torná-lo ainda mais útil.

#### 3. Dados adicionais desejados
Quais dados adicionais você gostaria de ter acesso e buscaria ter para fazer uma análise mais completa dessas duas primeiras situações? Liste de 3 a 5 itens e porque gostaria de cada um.

---

## 3. FUNCTIONAL REQUIREMENTS

- Dashboards
- Login e Autenticação
- Multi usuário
- Integrações (API)
- Relatórios e Exportação
- Chat / Mensagens
- Kanban
- Busca e Filtros

## 4. USER PERSONAS

- Gestor/Admin
- CEO

## 5. TECHNICAL STACK

- **Frontend**: Next.js 14 (App Router) + React 18 + Tailwind CSS + shadcn/ui
- **Backend/API**: Next.js API Routes (Server Components)
- **Banco de Dados + Auth**: Supabase (PostgreSQL + RLS + Auth)
- **Linguagem**: TypeScript

## 6. DESIGN LANGUAGE

Um frontend bem elegante, uso adequado de cores e tipografia. Dashboards modernos e UX fluído.

Referências visuais:
- https://www.apple.com/br/iphone-air/
- https://www.pipefy.com/pt-br/produtos/crm-ai-studio/

## 7. PROCESS

- Break app build into logical milestones (steps)
- Each milestone should be a deliverable increment
- Prioritize core functionality first, then iterate
- Test each milestone before moving to the next

---
> Generated by NoCodeStartup Framework — optimized for Claude Code
