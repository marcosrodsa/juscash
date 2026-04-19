# JusCash Dash

Dashboard de performance de campanhas e funil de vendas da JusCash — empresa de antecipação de créditos judiciais para advogados.

## Stack

- **Next.js 14** (App Router) + **React 18**
- **TypeScript** (strict mode)
- **Tailwind CSS** + **shadcn/ui**
- **Supabase** (PostgreSQL + Auth + Row Level Security)

## Estrutura de Pastas

```
/src
  /app            — rotas, layouts e pages (App Router)
  /components     — componentes React reutilizáveis
    /ui           — componentes shadcn/ui
  /lib            — utilitários, helpers, Supabase client
  /types          — tipos e interfaces TypeScript
  /hooks          — custom React hooks
  /services       — lógica de negócio e chamadas a APIs
/public           — assets estáticos (imagens, ícones)
/docs             — documentação do projeto (PRD)
```

## Convenções

- TypeScript strict em todo o projeto
- Componentes funcionais com arrow functions
- Tailwind CSS para estilização (sem CSS modules)
- shadcn/ui como base de componentes UI
- Variáveis de domínio em português (ex: `leads`, `funil`, `ganhos`, `propostas`)
- Nomes de arquivos em kebab-case
- Um componente por arquivo
- Server Components por padrão; `"use client"` apenas quando necessário

## Identidade Visual

Design elegante e moderno, inspirado em Apple e Pipefy:
- Tipografia limpa e hierarquia clara
- Dashboards com cards, gráficos e métricas bem espaçados
- Paleta de cores da marca JusCash
- UX fluído com transições suaves
- Layout responsivo

## Comandos

```bash
npm run dev       # servidor de desenvolvimento
npm run build     # build de produção
npm run lint      # linting
```

## PRD

Documentação completa do projeto em [docs/PRD.md](docs/PRD.md).
