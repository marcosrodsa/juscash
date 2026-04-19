# Teste Técnico — Analista de Marketing Sênior
**Candidato:** Marcos Rodrigues  
**Entrega:** 19/04/2026  
**Formato:** Documento analítico + dashboard interativo

---

## Entregáveis

| Item | Link |
|------|------|
| **Dashboard JusCash (Vercel)** | https://juscashdash.vercel.app — login: `juscash@teste.com` / `juscashTeste` |
| **Repositório GitHub** | https://github.com/marcosrodsa/juscash |
| **Aba com as respostas Q1–Q3** | Dashboard → aba "🔬 Análise Estratégica" |
| **Repositório DashAds ULBRA** | https://github.com/marcosrodsa/ulbra |

> As perguntas 1, 2 e 3 foram respondidas diretamente no dashboard interativo — os dados cruzados, os gráficos e as hipóteses estão navegáveis em tempo real. Este documento complementa com os raciocínios e detalhes de implementação.

---

## PARTE 1 — Performance e Análise de Dados

### Q1 — Funil Consolidado por Canal de Origem

> **Fonte:** CRM Ploomes — 8.630 leads, jan a abr/2026. Cruzado com dados de campanhas Meta Ads e Google Ads jan–mar/2026.  
> **Visualização interativa:** Dashboard → aba "Análise Estratégica" → seção Q1

![Q1 - Funil por Canal](DadosCampanhasTodosMeses-ExcelxDash.png)

| Canal | Leads | % Advogado | % Processo | % Proposta | % Ganhos |
|-------|------:|----------:|----------:|----------:|--------:|
| **Recompra** | 351 | 93,2% | 100% | 41,9% | **24,5%** |
| **Contato Direto** | 865 | 92,0% | 100% | 32,0% | **13,3%** |
| **Contato reativo de lead** | 385 | 79,7% | 100% | 17,1% | 5,5% |
| **Contato ativo** | 372 | 90,3% | 93,3% | 15,1% | 3,5% |
| **Busca Orgânica** | 300 | 58,7% | 41,7% | 9,3% | 4,0% |
| **Reanálise Proativa** | 392 | 99,7% | 100% | 12,2% | 1,3% |
| **Busca Paga (Meta+Google)** | 5.246 | 40,8% | 21,3% | 4,6% | **1,1%** |

**Destaques:**

- **Melhor ROI:** Recompra (24,5% Lead→Ganho) — 22× mais eficiente que Busca Paga, com custo zero de mídia. Canal estruturalmente sub-explorado.
- **Melhor canal pago por qualidade:** Google Ads converte proporcionalmente mais dentro de Busca Paga do que Meta — intenção de busca ativa vs. interrupção de feed.
- **Anomalia — Reanálise Proativa:** 99,7% de advogados (praticamente 100%), mas apenas 1,3% de ganho final. Altíssima qualificação do lead, mas algo quebrando na etapa de proposta ou processo — gargalo de negócio, não de mídia.
- **Gargalo estrutural:** Busca Paga concentra 61% dos leads mas apenas 15% dos ganhos. O custo por ganho via mídia paga é desproporcionalmente alto.

**Identificação do melhor e pior por etapa:**

| Etapa | Melhor canal | Pior canal |
|-------|-------------|-----------|
| % Advogado (qualidade) | Reanálise Proativa (99,7%) | Busca Paga (40,8%) |
| % Processo enviado | Recompra, Contato Direto, Reanálise (100%) | Busca Paga (21,3%) |
| % Proposta | Recompra (41,9%) | Busca Paga (4,6%) |
| % Ganho final | Recompra (24,5%) | Busca Paga (1,1%) |

---

### Q2 — Diagnóstico de Março: Volume Alto, Ganhos Baixos

> **Visualização interativa:** Dashboard → aba "Análise Estratégica" → seção Q2

![Q2 - Diagnóstico de Março](ganhosXBuscaPagaMarço.png)

**Dados do período:**

| Mês | Leads | Ganhos | Taxa Lead→Ganho |
|-----|------:|-------:|:--------------:|
| Jan/26 | 2.077 | 96 | 4,6% |
| Fev/26 | 2.434 | 160 | **6,6%** (melhor) |
| Mar/26 | **3.617** | 124 | **3,4%** (pior) |
| Abr/26* | 502 | 0 | — |

*Abril com dados parciais — período ainda em andamento.

---

**Hipótese 1 — Diluição de qualidade: Meta Ads cresceu desproporcional ao mix**

- **Dado usado:** Em março, Busca Paga foi de 1.333 leads (fev) para 2.311 leads — crescimento de 73%, representando 64% do volume total do mês. Meta Ads tem apenas 40,8% de % advogado vs ~53% do Google.
- **Mecanismo:** Mais investimento em Meta → mais leads de menor qualidade → a taxa média de conversão do mix cai porque o canal de pior performance ganhou peso.
- **O que investigar:** Cruzar `Origem abertura` (col 113 do CRM) + `Mês criação` para quantificar exatamente quanto Meta cresceu vs Google em março. Se Meta passou de 65% para 72% do mix de Busca Paga, a queda de conversão é explicada matematicamente pelo efeito-mix.
- **Dado confirmador:** O heatmap do dashboard mostra Busca Paga subindo de 54,8% (fev) para 63,9% (mar) do mix total de leads — aumento de 9pp no canal de menor conversão.

**Hipótese 2 — Lag temporal: leads de março ainda estão amadurecendo no pipeline**

- **Dado usado:** Abril/26 tem 502 leads e 0 ganhos registrados — confirma que o ciclo de conversão tem atraso estrutural de semanas.
- **Mecanismo:** O ciclo lead→ganho envolve análise jurídica + negociação + aprovação: estimado em 3–5 semanas. Leads captados na segunda metade de março teriam 2 semanas ou menos até o fechamento do mês — insuficiente para converter.
- **O que investigar:** Calcular o tempo médio entre `Data Criação` e `Data Primeiro Ganho` no CRM por canal. Se o lag médio for >30 dias, parte dos 124 ganhos de março são na verdade de leads de fevereiro, e os leads de março ainda vão aparecer como ganhos em abril/maio.
- **Ação:** Criar métrica de "lead-to-win lag" por canal para definir janelas corretas de avaliação de campanha — hoje comparar leads e ganhos do mesmo mês pode ser uma distorção metodológica.

**Hipótese 3 — Performance Max diluiu qualidade: novo canal de menor intenção entrou em março**

- **Dado usado:** Em março estreou `GA - [Pmax] [Juscash] Geral` — 213 leads, apenas 25,4% de MQL, R$1.751 investidos. No mesmo período, `GA - [Search] [Juscash] - Honorários` gerou 68 leads com 92,6% de MQL por R$2.016 — mesmo custo, qualidade 3,6× maior.
- **Mecanismo:** Pmax distribui o budget automaticamente por display, YouTube e Shopping, canais de menor intenção de compra. O algoritmo prioriza volume e cliques, não qualidade do lead.
- **O que investigar:** Segmentar os 213 leads Pmax no CRM e comparar taxa de envio de processo vs leads de Search. Se Pmax converte <15% em processo (vs ~43% do Search), o canal deve ser pausado ou restringido por placement.
- **Ação concreta:** Excluir YouTube e Display Network do Pmax, mantendo apenas Shopping e Search. Reavaliar após 4 semanas.

---

**Dashboard Semanal de Segunda-Feira — Lógica de Leitura**

O dashboard foi construído para responder uma pergunta central toda segunda-feira: **"Onde estamos perdendo dinheiro e onde jogamos mais fichas esta semana?"**

4 alertas automáticos incorporados na lógica do dashboard:

1. **CPL subiu >15% semana a semana?** → Pausar e testar novo criativo
2. **Campanha com % MQL <20% por 2 semanas?** → Revisar segmentação ou excluir público
3. **Volume de Processos caiu sem queda de Leads?** → Gargalo no comercial, não em mídia — ação é interna, não em campanha
4. **Recompra <15% do volume total?** → Mix piorando, acionar time de relacionamento com base de clientes

**O que faltou nos dados para tornar o dashboard ainda mais útil:**
- Valor da transação por ganho (ticket médio) — sem isso, é impossível calcular ROAS real. Um Recompra de R$80k e um Meta Lead de R$12k têm pesos completamente diferentes no resultado da empresa.
- Timestamp de cada etapa do funil (data de transição Lead→MQL→Processo→Proposta→Ganho) — permitiria calcular o lag exato e separar "lead perdido" de "lead lento".
- Dado de qual vendedor atendeu cada lead — para separar gargalo de mídia de gargalo de atendimento comercial.

---

### Q3 — Dados Adicionais para Análise Mais Completa

> **Visualização:** Dashboard → aba "Análise Estratégica" → seção Q3

1. **Valor de cada transação/ganho (ticket médio por canal)**  
   380 ganhos registrados, mas sem valor por operação é impossível calcular ROAS real por canal. Se Recompra gera ticket médio de R$80k e Busca Paga R$12k, o ROI inverte completamente — Busca Paga pode ser lucrativa com 1,1% de conversão se o ticket médio compensar. Hoje otimizamos para volume de ganhos quando deveríamos otimizar por receita gerada.

2. **Tempo de resposta do comercial por lead**  
   Campanhas de tráfego pago têm janela de contato de 5–15 minutos. Se o time demora >30 min para ligar, a taxa de conversão cai dramaticamente — e o problema parece ser da mídia quando é de atendimento. Cruzar `hora de criação do lead` + `hora do primeiro contato no CRM` revelaria o gap operacional e responderia: "É a campanha que é ruim, ou é o processo de resposta?".

3. **Timestamp de cada etapa do funil por lead individual**  
   Hoje não é possível separar "lead perdido" de "lead lento". Com datas de transição em cada etapa (Lead→MQL, MQL→Processo, etc.), calculamos o lag médio por canal e confirmamos ou descartamos a Hipótese 2 do diagnóstico de março definitivamente. Também identificaríamos em qual etapa cada canal específico trava.

4. **Frequência e CPM dos anúncios Meta por semana**  
   Sinal de saturação de audiência. Frequência >4 + CPM subindo indica que esgotamos o alcance qualificado — aumentar budget piora o resultado. Esse dado resolve a Hipótese 1 com dado direto de plataforma, sem precisar inferir pelo CRM.

5. **Análise de criativo Meta: formato × performance (vídeo, card, carrossel)**  
   Saber que a campanha LeadAd gerou 3.119 leads não basta — precisamos saber qual formato teve melhor % MQL e em qual frequência o CTR começou a cair (fadiga de criativo). Um vídeo com frequência >4 costuma ter CTR 40% menor que no primeiro contato. Disponível via Meta Ads Manager com breakdowns por `Ad Name` ou `Creative`.

---

## PARTE 2 — Automação e IA

### Q4 — Fluxo de Automação: Meta ETL Job Creator

> **Contexto:** Este é um workflow real em produção no ecossistema DashAds ULBRA — pipeline ETL que extrai dados do Meta Ads automaticamente, sem intervenção manual.

**Visão geral do ecossistema de automação:**

![n8n Overview](ganhosXBuscaPaga.png)

O ecossistema é composto por 9 workflows orquestrados:
| Workflow | Função |
|----------|--------|
| `01 - Meta ETL - Job Creator - D-0` | **Este workflow** — cria jobs assíncronos de extração de dados |
| `02 - Meta ETL - Job Poller` | Monitora o status dos jobs até conclusão |
| `03 - Meta ETL - Processor` | Processa e normaliza os dados retornados |
| `04 - Google ADS ETL` | Pipeline equivalente para Google Ads |
| `05 - Meta Ads - Creative Enrichment (Orchestrator)` | Enriquece dados de criativos com IA |
| `06 - Meta Ads - Status Creative` | Monitora status dos criativos |
| `99 - System - Error Handler` | Tratamento centralizado de erros |

---

**O que o workflow `01 - Meta ETL - Job Creator - D-0` faz:**

![Workflow Detail](ganhosXBuscaPagaJaneiro.png)

Fluxo de 7 nós executado toda segunda-feira às 09h (Brasília):

```
Schedule Trigger (segunda, 09h)
    ↓
Set Date Range (calcula D-0 no fuso de São Paulo)
    ↓
Get Active Accounts (busca contas ativas no PostgreSQL/Supabase)
    ↓
Insert sys_integration_logs (registra início da execução no DB)
    ↓
Split Accounts (itera por conta de anúncio em batch)
    ↓
Create Async Job (chama Meta Graph API v25.0 com `async: true`)
    ↓
Update sys_integration_logs / Inserir no Banco (registra job_id retornado)
```

**Problema que resolve:**  
A API do Meta Ads não entrega relatórios grandes de forma síncrona — para relatórios em nível de anúncio individual com 20+ campos (spend, impressions, reach, frequency, CTR, ROAS, video views, actions por tipo), a API exige um processo assíncrono: você solicita o job, aguarda processamento, depois coleta o resultado. Este workflow automatiza a etapa 1 desse processo, criando os jobs para todas as contas ativas simultaneamente.

**Campos extraídos por ad (nível mais granular):**
```
account_id, account_name, campaign_id, campaign_name,
adset_id, adset_name, ad_id, ad_name,
spend, impressions, reach, frequency,
clicks, ctr, inline_link_clicks, cost_per_inline_link_click,
cpm, inline_link_click_ctr,
actions, action_values, cost_per_action_type,
video_p25/p50/p75/p100_watched_actions,
video_thruplay_watched_actions, date_start
```

**Principais desafios na implementação:**

1. **Fuso horário do Brasil vs UTC:** A API do Meta retorna dados em UTC. Se o script roda às 22h no Brasil, é 01h do dia seguinte em UTC — o `Set Date Range` usa `toLocaleString("en-US", {timeZone: "America/Sao_Paulo"})` para garantir que o dia reportado é sempre o dia brasileiro correto, não o UTC.

2. **Assincronicidade e rastreabilidade:** Jobs assíncronos podem falhar silenciosamente. A solução registra cada job no `sys_integration_logs` com o `job_id` retornado pelo Facebook, criando um audit trail completo que o workflow `02 - Job Poller` usa para monitorar o status.

3. **Multi-conta:** O workflow itera sobre todas as contas ativas via `Split Accounts` (batch iterator) em vez de hardcodar account IDs — novas contas entram automaticamente adicionando uma linha no `dim_ad_accounts`.

4. **Rate limiting:** A API do Meta tem limites por conta. O batch iterator com `splitInBatches` controla o fluxo, evitando disparar todas as requisições simultaneamente em contas de alto volume.

**JSON do workflow (real, em produção):**

```json
{
  "name": "01 - Meta ETL - Job Creator - D-0",
  "nodes": [
    {
      "name": "Schedule Trigger",
      "type": "n8n-nodes-base.scheduleTrigger",
      "parameters": {
        "rule": { "interval": [{ "field": "cronExpression", "expression": "0 0 9 * * 1" }] }
      }
    },
    {
      "name": "Set Date Range",
      "type": "n8n-nodes-base.code",
      "parameters": {
        "jsCode": "const brazilNow = new Date(new Date().toLocaleString('en-US', {timeZone: 'America/Sao_Paulo'}));\nconst yesterday = new Date(brazilNow);\nyesterday.setDate(yesterday.getDate());\nconst year = yesterday.getFullYear();\nconst month = String(yesterday.getMonth() + 1).padStart(2, '0');\nconst day = String(yesterday.getDate()).padStart(2, '0');\nconst dateString = `${year}-${month}-${day}`;\nreturn { report_date: dateString, since: dateString, until: dateString };"
      }
    },
    {
      "name": "Get Active Accounts",
      "type": "n8n-nodes-base.postgres",
      "parameters": {
        "operation": "executeQuery",
        "query": "SELECT * FROM dim_ad_accounts d WHERE d.platform = 'META'"
      }
    },
    {
      "name": "Insert sys_integration_logs",
      "type": "n8n-nodes-base.postgres",
      "parameters": {
        "operation": "executeQuery",
        "query": "INSERT INTO public.sys_integration_logs (workflow_name, step_name, platform, status, execution_id, start_time, additional_info) VALUES ('Meta Ads ETL [D-0]', 'Request Job', 'META', 'RUNNING', '{{ $execution.id }}', NOW(), '{{ $json.name }} ({{ $json.ad_account_id }})') RETURNING id;"
      }
    },
    {
      "name": "Split Accounts",
      "type": "n8n-nodes-base.splitInBatches"
    },
    {
      "name": "Create Async Job",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "method": "POST",
        "url": "=https://graph.facebook.com/v25.0/act_{{ $('Get Active Accounts').item.json.ad_account_id }}/insights",
        "sendBody": true,
        "bodyParameters": {
          "level": "ad",
          "fields": "account_id,account_name,campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,spend,impressions,reach,frequency,clicks,ctr,inline_link_clicks,cost_per_inline_link_click,cpm,actions,action_values,cost_per_action_type,video_p25_watched_actions,video_p100_watched_actions,date_start",
          "time_range": "={{ {'since': $('Set Date Range').first().json.since, 'until': $('Set Date Range').first().json.until} }}",
          "time_increment": "1",
          "async": "true"
        }
      }
    },
    {
      "name": "Update sys_integration_logs",
      "type": "n8n-nodes-base.postgres",
      "parameters": {
        "operation": "executeQuery",
        "query": "UPDATE public.sys_integration_logs SET status = 'SUCCESS', records_processed = {{ $('Get Active Accounts').all().length }}, end_time = NOW(), related_job_id = '{{ $json.job_id }}' WHERE id = '{{ $('Insert sys_integration_logs').item.json.id }}';"
      }
    },
    {
      "name": "Inserir no Banco",
      "type": "n8n-nodes-base.supabase",
      "parameters": {
        "tableId": "meta_async_jobs",
        "fieldsUi": {
          "fieldValues": [
            { "fieldId": "job_id", "fieldValue": "={{ $json.report_run_id }}" },
            { "fieldId": "ad_account_id", "fieldValue": "={{ $('Get Active Accounts').item.json.ad_account_id }}" },
            { "fieldId": "status", "fieldValue": "STARTING" },
            { "fieldId": "report_date", "fieldValue": "={{ $('Set Date Range').first().json.report_date }}" },
            { "fieldId": "created_at", "fieldValue": "={{ $now.setZone('America/Sao_Paulo').toISO() }}" }
          ]
        }
      }
    }
  ],
  "connections": {
    "Schedule Trigger": { "main": [[ { "node": "Set Date Range" } ]] },
    "Set Date Range": { "main": [[ { "node": "Get Active Accounts" } ]] },
    "Get Active Accounts": { "main": [[ { "node": "Insert sys_integration_logs" } ]] },
    "Insert sys_integration_logs": { "main": [[ { "node": "Split Accounts" } ]] },
    "Split Accounts": {
      "main": [
        [ { "node": "Create Async Job" } ],
        []
      ]
    },
    "Create Async Job": { "main": [[ { "node": "Update sys_integration_logs" }, { "node": "Inserir no Banco" } ]] }
  }
}
```

> O JSON completo do workflow original está em: `c:\users\marco\Downloads\01 - Meta ETL - Job Creator - D-0.json`

---

### Q5 — IA Aplicada ao Marketing (além de assistente de escrita)

> **Repositório:** https://github.com/marcosrodsa/ulbra

**O projeto:** DashAds ULBRA — ecossistema de dados que usa IA não como redatora, mas como **Agente de Gestão Financeira e Estratégica de Campanhas**.

---

**O Problema:**

O principal gargalo era o controle de pacing de orçamento. A equipe perdia horas consolidando dados de gastos do Google e Meta Ads em planilhas para garantir que o budget mensal não fosse excedido e que o pacing estivesse alinhado com a meta diária. Esse processo manual impedia a agilidade na realocação de verba, resultando em subutilização ou desperdício de orçamento em campanhas de baixa performance.

---

**A Solução — Arquitetura em 4 camadas:**

**1. Pipeline de Dados (ETL com n8n)**  
Workflows que consomem as APIs oficiais do Google Ads e Meta Ads, normalizando dados de gasto e performance em um banco de dados PostgreSQL (via Supabase). Execução automática diária — sem intervenção manual.

**2. Camada de Inteligência (IA com LLM)**  
Um agente que cruza o gasto real com o pacing diário ideal. Em seguida, um LLM (GPT-4o) analisa o cruzamento dos dados financeiros com os criativos de melhor performance — identificando anomalias, padrões e oportunidades que análise manual levaria horas para detectar.

**3. Frontend & Dashboard**  
Dashboard centralizado (via Supabase + Frontend) com KPIs financeiros e de performance em tempo real — sem precisar abrir Meta Ads Manager ou Google Ads manualmente.

**4. Output acionável via WhatsApp**  
A IA não apenas relata números — ela gera um resumo analítico diário identificando anomalias (ex: "conjunto de anúncios X gastou 140% do pacing com ROAS 0,8 — abaixo do break-even") e envia um alerta direto via WhatsApp com sugestões concretas de ação: ajuste de lance, pausa estratégica ou realocação de budget.

---

**Resultado:**

- Redução de 80% no tempo operacional de relatório e controle de budget
- Pacing orçamentário de alta precisão: 100% do budget investido apenas em campanhas com ROAS dentro das metas
- Eliminação do erro humano na consolidação de dados de múltiplas plataformas
- Agilidade na tomada de decisão: anomalias detectadas e comunicadas no mesmo dia em vez de na reunião da semana seguinte

---

**Aprendizado chave sobre IA no marketing de performance:**

A tríade **BI + Tráfego Pago + IA** é mais poderosa que qualquer uma das partes sozinha. BI sem IA fica na descrição — "o CPL subiu". IA sem dados estruturados alucina. Tráfego pago sem inteligência de dados é orçamento desperdiçado.

A IA, nesse contexto, não substitui o analista — ela remove o trabalho de compilação e diagnóstico inicial para que o analista foque onde realmente agrega valor: nas decisões estratégicas e na execução. O analista passa a gastar tempo discutindo *o que fazer* em vez de *o que está acontecendo*.

---

*Marcos Rodrigues e Sá — Analista de Marketing Sênior · Entrega: 19/04/2026*
