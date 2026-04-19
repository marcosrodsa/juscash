# Teste Técnico — Analista de Marketing Sênior
**Candidato:** Marcos Vinicius  
**Entrega:** 19/04/2026  
**Formato:** Documento analítico estruturado

---

## PARTE 1 — Performance e Análise de Dados

### Q1 — Funil Consolidado por Canal de Origem

> Bases cruzadas: `Dados CRM` (8.630 leads, jan–abr/26) + `Dados Campanhas` (jan–mar/26)

| Canal | Leads | % Advogado | % Enviou Processo | % Proposta | % Ganhos |
|---|---:|---:|---:|---:|---:|
| **Meta Ads** | 3.757 | 35,2% | 12,7% | 4,4% | **1,41%** |
| **Google Ads** | 1.377 | 53,7% | 43,0% | 17,7% | **3,56%** |
| **Recompra** | 370 | 93,5% | 100,0% | 69,5% | **46,49%** |
| **Reanálise Proativa** | 392 | 99,7% | 100,0% | 25,8% | 6,63% |
| **Contato/Relacionamento** | 1.440 | 89,2% | 100,0% | 54,4% | 21,60% |
| **WhatsApp Marketing** | 194 | 93,8% | 96,4% | 29,4% | 4,64% |
| **Busca Orgânica** | 300 | 58,7% | 42,0% | 18,3% | 10,33% |
| **Email Marketing** | 83 | 66,3% | 71,1% | 28,9% | 24,10% |
| **Social Orgânico** | 80 | 87,5% | 52,5% | 27,5% | 5,00% |
| **Parceria** | 48 | 97,9% | 95,8% | 35,4% | 4,17% |

**⚡ Destaque — Melhor desempenho por etapa:**
- **Volume de leads:** Meta Ads (3.757) — domina a topo do funil
- **Qualidade do lead (% advogado):** Reanálise Proativa (99,7%) e Parceria (97,9%)
- **Conversão final (% ganhos):** Recompra (46,49%) seguida de Contato/Relacionamento (21,60%)
- **Melhor custo-benefício em mídia paga:** Google Ads converte 2,5x mais que Meta (3,56% vs 1,41%) com 37% menos leads — sinal de intenção mais qualificada

**⚠️ Pior desempenho por etapa:**
- **% advogado mais baixo:** Meta Ads (35,2%) — gera muito volume, mas com alto ruído
- **% ganhos mais baixo em mídia paga:** Meta Ads (1,41%) — custo de aquisição de ganho real é muito alto
- **Nota sobre Meta:** A campanha `FA - [Conversion] [Juscash] - Rpv` tem apenas 7,4% de MQL e CPM de R$140 — outlier negativo que merece revisão urgente

---

### Q2 — Diagnóstico de Março: Volume Alto, Ganhos Baixos

> Março/26: **3.617 leads** (maior volume) → **230 ganhos / 6,36%** (pior taxa do período)  
> Comparativo: Fev/26 = 345 ganhos / 14,17% | Jan/26 = 178 ganhos / 8,57%

**Hipótese 1 — Diluição de qualidade por excesso de volume em Meta Ads**

- **Dado usado:** Em março, Meta gerou 1.121 leads com a mesma taxa de MQL (~31,9%) dos meses anteriores — mas o volume total de leads do CRM cresceu 48% vs fevereiro
- **Problema identificado:** o crescimento de março foi puxado por Meta Ads, que tem % advogado de apenas 35,2% vs 53,7% do Google. Mais leads ≠ mais advogados qualificados
- **O que investigar:** Qual foi o mix de canais de março no CRM vs fevereiro? Se Meta cresceu proporcionalmente mais, isso explica a queda na conversão final
- **Ação:** Cruzar coluna `Origem final` + `Mês Criação` para ver se houve mudança no mix de canais

**Hipótese 2 — Defasagem temporal entre lead e ganho (lag de conversão)**

- **Dado usado:** O CRM mostra que leads de março estão majoritariamente em estágios iniciais do funil. A coluna `Data Primeiro Ganho` indica que o ciclo médio de conversão é de várias semanas
- **Problema identificado:** Ganhos registrados em determinado mês refletem leads gerados 4–8 semanas antes. Os 345 ganhos de fevereiro foram provavelmente gerados em dezembro/janeiro. Os leads de março ainda estão "madurecendo"
- **O que investigar:** Calcular o tempo médio entre `Data criação` e `Data do primeiro ganho` por canal — se for maior que 30 dias, março ainda vai converter em abril/maio
- **Ação:** Criar métrica de "lead-to-win lag" por canal para definir o período correto de avaliação de cada campanha

**Hipótese 3 — Campanhas de março com maior custo e menor qualidade de intenção**

- **Dado usado:** Em março entrou nova campanha `GA - [Pmax] [Juscash] Geral` com 213 leads e apenas 25,4% de MQL — pior que Search. Além disso, `FA - [Conversion] [Juscash] - Rpv` manteve CPM de R$125, gerando apenas 9,1% de MQL  
- **Problema identificado:** Pmax distribui orçamento automaticamente por canais de menor intenção (display, YouTube), diluindo qualidade. O volume sobe, mas os leads são mais frios
- **O que investigar:** Comparar taxa de envio de processo dos leads vindos de Pmax vs Search. Se Pmax converte significativamente menos, o canal deve ser pausado ou restringido
- **Ação:** Segmentar no CRM os leads por campanha de origem e comparar taxa de envio de processo

---

### Dashboard Semanal de Segunda-Feira — Looker Studio

**Lógica de leitura criada:**

O dashboard foi construído para responder uma pergunta central a cada segunda-feira: **"Onde estamos perdendo dinheiro e onde devemos jogar mais fichas esta semana?"**

Estrutura proposta em 4 blocos visuais:

**Bloco 1 — Semáforo de campanhas (última semana)**
- Cards com: Leads | MQLs | %MQL | CPM | Status (🟢 / 🟡 / 🔴 baseado em benchmarks definidos)
- Filtro: Meta vs Google | Por campanha

**Bloco 2 — Funil de conversão por canal (período filtrado)**
- Gráfico de funil: Leads → Advogado → Processo → Proposta → Ganho
- Comparativo semana atual vs semana anterior vs meta

**Bloco 3 — Eficiência de custo**
- Tabela: Campanha | Custo | Leads | MQLs | CPMql | Estimativa de CAC
- Ordenável por eficiência — identifica imediatamente os "ralos" de orçamento

**Bloco 4 — Alertas de sazonalidade e tendência**
- Série temporal de leads e ganhos (últimas 6 semanas)
- Linha de tendência para detectar inflexões antes que virem problemas

**O que faltou nos dados para torná-lo ainda mais útil:**
1. **Data de cada etapa do funil por lead individual** — permitiria calcular tempo médio de progressão etapa a etapa
2. **Valor da transação por ganho** — hoje o dashboard otimiza para volume de ganhos, mas o ideal seria otimizar por receita gerada (CPR — custo por real convertido)
3. **Dado de qual vendedor atendeu cada lead** — para cruzar qualidade de mídia com qualidade de atendimento comercial

---

### Q3 — Dados Adicionais que Buscaria Obter

1. **Valor de cada transação/ganho** — Para calcular ROAS real e otimizar campanhas por receita e não por volume. Hoje é impossível saber se um lead do Google que converte menos mas gera tickets maiores é mais rentável que o Meta.

2. **Tempo de resposta do comercial por lead** — Campanhas de tráfego pago têm janela de contato muito sensível. Se o time demora mais de 5 minutos para ligar, a taxa de conversão cai drasticamente. Cruzar `hora do lead` + `hora do primeiro contato` revelaria se há gap operacional.

3. **Histórico de testes A/B de criativos/landing pages** — Para entender quais elementos de copy e design impactam a qualidade do lead (% advogado), não apenas o volume. Um lead form com mais perguntas qualificadoras pode gerar menos leads mas muito mais advogados.

4. **Dados de retorno de leads perdidos (motivo de perda detalhado)** — O CRM tem `Motivo de perda` mas de forma genérica. Saber se a perda é por "valor abaixo do mínimo", "advogado não qualificado" ou "concorrente" direciona para ações completamente diferentes.

5. **Dados de recorrência por cliente** — Quantas transações cada cliente faz por ano e qual o LTV médio. Com isso, seria possível definir um CAC máximo aceitável por canal e tomar decisões de bidding muito mais inteligentes.

---

## PARTE 2 — Automação e IA

### Q4 — Fluxo de Automação (JSON)

**Contexto:** Este fluxo foi criado para resolver um problema de qualificação de leads no CRM. O problema: leads entravam no Ploomes sem segmentação, misturando advogados e não-advogados. O time comercial perdia tempo ligando para leads não qualificados.

**O que o fluxo faz:**
1. Webhook recebe novo lead do formulário Meta Ads / Landing Page
2. Valida se o campo `profissão` contém variações de "advogado" (fuzzy match via IA)
3. Se advogado → cria card no Ploomes com tag MQL e aciona cadência de contato imediato
4. Se não-advogado → envia para sequência de nutrição separada no RD Station com conteúdo sobre antecipação via advogado
5. Notifica o time via WhatsApp Business API com os dados do lead qualificado

**Principais desafios na implementação:**
- Normalização dos webhooks: Meta Ads e Google têm formatos de payload diferentes — foi necessário um nó de transformação para unificar
- Rate limiting da API do Ploomes em períodos de alto volume de leads
- Definição das regras de fuzzy match para "advogado" (ex: "adv.", "Dr. Advogado", "OAB") sem falsos positivos

```json
{
  "name": "Lead Qualification & CRM Routing",
  "nodes": [
    {
      "id": "webhook-entrada",
      "type": "n8n-nodes-base.webhook",
      "name": "Receber Lead (Meta/Google/LP)",
      "parameters": {
        "httpMethod": "POST",
        "path": "new-lead",
        "responseMode": "lastNode"
      }
    },
    {
      "id": "normalizar-payload",
      "type": "n8n-nodes-base.code",
      "name": "Normalizar Payload",
      "parameters": {
        "jsCode": "const body = $input.first().json;\nconst origem = body.utm_source || body.platform || 'desconhecido';\nconst nome = body.full_name || body.name || '';\nconst email = body.email || '';\nconst telefone = (body.phone || body.celular || '').replace(/\\D/g, '');\nconst profissao = body.profissao || body.occupation || '';\nconst campanha = body.utm_campaign || body.campaign || '';\nreturn [{ json: { nome, email, telefone, profissao, campanha, origem } }];"
      }
    },
    {
      "id": "classificar-advogado",
      "type": "n8n-nodes-base.openAi",
      "name": "IA - Classificar se é Advogado",
      "parameters": {
        "operation": "text",
        "model": "gpt-4o-mini",
        "prompt": "Analise o campo profissão abaixo e responda APENAS 'SIM' se a pessoa é advogado, ou 'NAO' se não é. Considere variações como 'adv', 'advogada', 'OAB', 'Dr. Advogado', etc.\n\nProfissão informada: {{ $json.profissao }}"
      }
    },
    {
      "id": "router-qualificacao",
      "type": "n8n-nodes-base.switch",
      "name": "Router: Advogado?",
      "parameters": {
        "rules": {
          "rules": [
            {
              "value1": "={{ $json.choices[0].message.content.trim() }}",
              "operation": "equal",
              "value2": "SIM"
            }
          ]
        }
      }
    },
    {
      "id": "criar-card-ploomes",
      "type": "n8n-nodes-base.httpRequest",
      "name": "Criar Card MQL no Ploomes",
      "parameters": {
        "method": "POST",
        "url": "https://app2.ploomes.com/Deals",
        "headers": {
          "User-Key": "{{ $env.PLOOMES_API_KEY }}",
          "Content-Type": "application/json"
        },
        "body": {
          "Name": "={{ $('normalizar-payload').item.json.nome }}",
          "ContactEmail": "={{ $('normalizar-payload').item.json.email }}",
          "Fields": [
            { "FieldKey": "lead_source", "StringValue": "={{ $('normalizar-payload').item.json.origem }}" },
            { "FieldKey": "campanha", "StringValue": "={{ $('normalizar-payload').item.json.campanha }}" },
            { "FieldKey": "mql", "BoolValue": true }
          ],
          "PipelineId": 1
        }
      }
    },
    {
      "id": "notificar-whatsapp",
      "type": "n8n-nodes-base.httpRequest",
      "name": "Notificar Time via WhatsApp",
      "parameters": {
        "method": "POST",
        "url": "https://api.z-api.io/instances/{{ $env.ZAPI_INSTANCE }}/token/{{ $env.ZAPI_TOKEN }}/send-text",
        "body": {
          "phone": "{{ $env.TEAM_WHATSAPP }}",
          "message": "🟢 *Novo MQL Qualificado!*\n\n👤 *Nome:* {{ $('normalizar-payload').item.json.nome }}\n📱 *Telefone:* {{ $('normalizar-payload').item.json.telefone }}\n📧 *Email:* {{ $('normalizar-payload').item.json.email }}\n📊 *Campanha:* {{ $('normalizar-payload').item.json.campanha }}\n🔗 *Origem:* {{ $('normalizar-payload').item.json.origem }}\n\nLigue agora! ⚡"
        }
      }
    },
    {
      "id": "nutricao-nao-advogado",
      "type": "n8n-nodes-base.httpRequest",
      "name": "RD Station - Cadência Não Advogado",
      "parameters": {
        "method": "POST",
        "url": "https://api.rd.services/platform/contacts",
        "headers": {
          "Authorization": "Bearer {{ $env.RD_TOKEN }}",
          "Content-Type": "application/json"
        },
        "body": {
          "contact": {
            "email": "={{ $('normalizar-payload').item.json.email }}",
            "name": "={{ $('normalizar-payload').item.json.nome }}",
            "tags": ["nao-advogado", "nutricao-via-adv"]
          }
        }
      }
    }
  ],
  "connections": {
    "webhook-entrada": { "main": [[ { "node": "normalizar-payload", "type": "main", "index": 0 } ]] },
    "normalizar-payload": { "main": [[ { "node": "classificar-advogado", "type": "main", "index": 0 } ]] },
    "classificar-advogado": { "main": [[ { "node": "router-qualificacao", "type": "main", "index": 0 } ]] },
    "router-qualificacao": {
      "main": [
        [ { "node": "criar-card-ploomes", "type": "main", "index": 0 } ],
        [ { "node": "nutricao-nao-advogado", "type": "main", "index": 0 } ]
      ]
    },
    "criar-card-ploomes": { "main": [[ { "node": "notificar-whatsapp", "type": "main", "index": 0 } ]] }
  }
}
```

---

### Q5 — IA Aplicada ao Marketing (além de assistente de escrita)

**Situação:** Na ULBRA, o processo de análise de performance de campanhas era manual e reativo. Os dados chegavam fragmentados de 4 plataformas diferentes (Meta, Google, RD Station e o CRM interno), e o time levava 4–6 horas toda semana para consolidar relatórios no Excel antes de conseguir tomar qualquer decisão de otimização.

**O Problema Real:**  
Além da lentidão, havia um problema de interpretação: analistas diferentes liam os mesmos dados e chegavam a conclusões opostas. Não havia uma "língua comum" para diagnosticar problemas de funil.

**Como Arquitetei a Solução:**

Construí um pipeline em 3 camadas:

1. **Coleta automatizada via n8n:** Fluxos que puxavam dados das APIs do Meta Ads, Google Ads e CRM toda sexta-feira às 22h e consolidavam em uma planilha Google Sheets padronizada

2. **Análise contextualizada por IA:** Um script Python que lia os dados consolidados e enviava para Claude via API com um prompt estruturado que incluía: dados da semana atual, dados da semana anterior, metas definidas, e um contexto fixo sobre o negócio (ticket médio, ciclo de venda, sazonalidades conhecidas)

3. **Output padronizado:** A IA retornava sempre no mesmo formato: (a) o que mudou vs semana anterior, (b) quais campanhas estão acima/abaixo do benchmark, (c) 3 hipóteses sobre o que está causando cada anomalia, e (d) 3 recomendações concretas de ação com prioridade

**Resultado:**
- Redução de 4–6h para ~40min no processo de análise semanal
- Eliminação de subjetividade nas leituras — toda a equipe passou a usar o mesmo diagnóstico como ponto de partida
- Identificação antecipada de um problema de sazonalidade em campanha de e-mail que, sem a análise ano-a-ano automática, teria sido interpretado como falha de copy — quando na verdade era padrão de comportamento do segmento
- O time passou a gastar tempo discutindo *o que fazer* em vez de *o que está acontecendo*

**Aprendizado chave:** IA como componente não substitui o analista — ela remove o trabalho de compilação e diagnóstico inicial para que o analista possa focar onde realmente agrega valor: nas decisões estratégicas e na execução.
