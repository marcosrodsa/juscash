# JusCash Dash

Dashboard de performance de campanhas e funil de vendas da JusCash — empresa de antecipação de créditos judiciais para advogados.

## 🚀 Quick Start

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
