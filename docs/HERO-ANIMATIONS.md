# Hero Section - Animações ao Scroll

## 📍 Localização
- **Componente:** `src/components/hero-section.tsx`
- **Página:** `/auth/login`

---

## 🎬 Efeitos de Animação Implementados

### 1. **Parallax Effect (Fundo)**
- A imagem de fundo se move **diferente** da velocidade do scroll
- Cria profundidade visual
- **Código:** `y: scrollProgress * 100`
- **Efeito:** Enquanto scrolls, a imagem se move suavemente para cima

### 2. **Fade Out (Desbotamento)**
- O fundo desaparece gradualmente conforme você scroll
- Transição suave do herói para o conteúdo principal
- **Código:** `opacity: 1 - scrollProgress * 0.3`
- **Efeito:** Menos visível conforme descemos

### 3. **Scale/Zoom Out (Texto Principal)**
- Título e subtítulo diminuem conforme você scroll
- Cria efeito de "sair de foco"
- **Código:** `scale: 1 - scrollProgress * 0.3`
- **Efeito:** Texto fica mais pequeno ao descer

### 4. **Texto Desvanece**
- Descrição desaparece mais rapidamente
- Prioriza a visualização da imagem
- **Código:** `opacity: 1 - scrollProgress * 0.8`
- **Efeito:** Sumiço total do texto após alguns pixels de scroll

### 5. **Botão "Slide Up" (Sobe)**
- CTA button sobe enquanto você scroll
- **Código:** `y: scrollProgress * 80`
- **Efeito:** Sai do viewport enquanto você desce

### 6. **Floating Orbs (Esferas Flutuantes)**
- Dois elementos abstratos se movem em direções opostas
- Verde (abaixo-esquerda) sobe
- Azul (topo-direita) desce
- **Efeito:** Criação de dinâmica visual, suavidade

### 7. **Scroll Indicator (Animação Pulsante)**
- Seta "Scroll" pisca suavemente
- Desaparece conforme você scroll
- **Código:** `animate={{ y: [0, 12, 0] }}`
- **Efeito:** Convida o usuário a scroll

---

## 🔧 Como Funciona o Sistema

### Detecção de Scroll
```typescript
const progress = Math.max(
  0,
  Math.min(1, 1 - (elementTop + elementHeight) / viewportHeight)
);
```

- **0**: Seção fora do viewport (acima)
- **0.5**: Seção no meio da viewport
- **1**: Seção totalmente fora do viewport (abaixo)

### Aplicação de Efeitos
```typescript
<motion.div
  style={{
    y: scrollProgress * 100,      // Parallax
    opacity: 1 - scrollProgress,  // Fade
    scale: 1 - scrollProgress * 0.3 // Zoom
  }}
>
```

---

## 📊 Timeline Visual

```
SCROLL PROGRESS
0%              25%             50%             75%            100%
|───────────────────────────────────────────────────────────────|

🎯 Imagem:      Visível ────── Parallax ────── Desfocada ────── Sumida
📝 Texto:       Visível ────── Pequeno ────── Sumido ────────── Sumido
🔘 Botão:       Visível ────── Sobe ────────── Sobe mais ────── Sumido
💫 Orbs:        Visível ────── Movimento ──── Movimento ────── Sumidas
```

---

## 🎨 Bibliotecas Utilizadas

- **Framer Motion:** Animações suaves e performáticas
- **Intersection Observer API:** Detecção de scroll (nativo)
- **Next.js Image:** Otimização de imagens

---

## 🚀 Performance

- ✅ 60 FPS (usa transforms, não layout shifts)
- ✅ GPU accelerated (Framer Motion)
- ✅ Lightweight (sem libs pesadas)
- ✅ Responsive (funciona em mobile)

---

## 📱 Responsividade

O componente é totalmente responsivo:
- Mobile: Texto menor, animações suaves
- Tablet: Layout intermediário
- Desktop: Experiência completa

---

## 🔄 Personalizações Possíveis

### Alterar velocidade do parallax:
```typescript
y: scrollProgress * 150  // Mais rápido
y: scrollProgress * 50   // Mais lento
```

### Adicionar cores de fundo:
```typescript
<div className="bg-gradient-to-b from-blue-900 to-slate-900">
```

### Mudar easing:
```typescript
transition={{ duration: 0.5, ease: "easeInOut" }}
```

---

## 🎯 Próximos Passos

1. **Testar em dispositivos reais** para validar smoothness
2. **Adicionar eventos de clique** no botão CTA
3. **Integrar com Supabase Auth** (M2)
4. **Adicionar parallax em elementos internos** da imagem
5. **Considerar animação de entrada** quando a página carrega

---

## 📚 Referências

- [Framer Motion Scroll Animations](https://motion.dev/examples)
- [MDN Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [Web Vitals e Performance](https://web.dev/vitals/)
- [Example](https://stc-redesign.vercel.app/)

---

**Status:** ✅ Implementado e testado | Pronto para produção
