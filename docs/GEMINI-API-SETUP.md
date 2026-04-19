# Setup da API Google Gemini para Geração de Imagens

## 📋 Pré-requisitos

1. Conta Google Cloud
2. API key do Google Gemini habilitada
3. Projeto criado no Google Cloud Console

---

## 🔑 Como Obter sua API Key

### 1. Acesse Google Cloud Console
- Vá para: https://console.cloud.google.com/
- Faça login com sua conta Google

### 2. Crie um Novo Projeto (se não tiver)
- Clique em "Create Project"
- Nome: "JusCash Dash"
- Clique em "Create"

### 3. Habilite a API Gemini
- Vá para "APIs & Services" > "Library"
- Procure por "Generative Language API"
- Clique e depois em "Enable"

### 4. Crie uma Chave de API
- Vá para "APIs & Services" > "Credentials"
- Clique em "Create Credentials" > "API Key"
- Copie a chave gerada

---

## 🚀 Como Usar

### Windows (PowerShell)
```powershell
$env:GOOGLE_API_KEY="sua-chave-aqui"
npm run generate:hero-images
```

### macOS/Linux (Bash)
```bash
export GOOGLE_API_KEY="sua-chave-aqui"
npm run generate:hero-images
```

### Ou defina no `.env.local`
```
GOOGLE_API_KEY=sua-chave-aqui
```

---

## 📸 Conceitos de Imagens

O script gera 2 conceitos:

### Conceito 1: Fluxo Financeiro Legal
- Dashboard com gráficos crescentes
- Moedas brasileiras em movimento circular
- Advogado analisando documentos
- Estilo: Clean, corporate, sophisticated

### Conceito 2: Crescimento & Confiança
- Advogado com tablet mostrando gráficos
- Chuva de moedas/créditos
- Prédios de escritórios ao fundo
- Estilo: Modern, energetic, trustworthy

---

## ⚠️ Custo

- **Gemini API:** Gratuita para uso moderado
- Primeiras 15 requisições: totalmente grátis
- Depois: ~$0.075 por imagem (preço aproximado)

Consulte [Pricing](https://ai.google.dev/pricing) para detalhes atualizados.

---

## 🛠️ Troubleshooting

### Erro: "API Key not found"
```bash
# Verifique se a chave está definida
echo $GOOGLE_API_KEY  # Linux/macOS
echo %GOOGLE_API_KEY% # Windows
```

### Erro: "API not enabled"
- Volte ao Google Cloud Console
- Certifique-se de que "Generative Language API" está habilitada
- Pode levar alguns minutos para ativar

### Erro: "Quota exceeded"
- Você atingiu o limite de requisições
- Aguarde 24h ou upgrade seu plano

---

## 📝 Próximos Passos

1. Gere as imagens com o script
2. Revise as 2 imagens em `public/hero-images/`
3. Escolha a melhor ou combine elementos
4. Próximo: Animar com **Veo 3** para criar vídeo hero

---

## 🎬 Animação com Veo 3

Depois de gerar as imagens estáticas, vamos criar a animação:

```bash
npm run generate:hero-video
```

A animação incluirá:
- Pan suave da câmera
- Gráficos crescendo
- Moedas girando
- Pulsação de elementos
- Duração: 3-5 segundos (loop)

---

Precisa de ajuda? Veja a [documentação oficial](https://ai.google.dev/docs)
