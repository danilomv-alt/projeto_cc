# Projeto 1

Aplicação web com **Next.js 16** (App Router), **TypeScript** e **Tailwind CSS 4**.

> **Status:** estrutura inicial. Por enquanto o projeto tem só a página padrão gerada pelo `create-next-app`.

## Stack

| Tecnologia | Versão | Observação |
|------------|--------|------------|
| Next.js | 16.5.0 | App Router, Turbopack, Cache Components e Partial Prefetching ativos |
| React | 19.3.1 | Server Components por padrão |
| TypeScript | 5 | `strict`, alias `@/*` apontando para a raiz |
| Tailwind CSS | 4.3.3 | Configuração CSS-first, sem `tailwind.config.ts` |
| ESLint | 10 | `eslint-config-next` |

Também estão **planejados** (citados no `CLAUDE.md`, mas ainda **não instalados**): shadcn/ui, React Hook Form + Zod e Supabase.

## Requisitos

- Node.js 20 ou superior
- npm

## Primeiros passos

```bash
npm install
npm run dev
```

Depois, abra [http://localhost:3000](http://localhost:3000). A página inicial fica em `app/page.tsx` e atualiza sozinha quando você salva.

## Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento na porta 3000 |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build de produção |
| `npm run lint` | Roda o ESLint |
| `npm run type-check` | Gera os tipos de rota do Next (`next typegen`) e roda `tsc --noEmit` |

Depois de uma série de mudanças, rode:

```bash
npm run type-check && npm run lint
```

> O `type-check` precisa do `next typegen` antes do `tsc`, porque tipos globais como `LayoutProps` são gerados pelo Next.

## Estrutura

```
projeto-1/
├── app/
│   ├── layout.tsx      # Layout raiz (fontes Geist, metadata)
│   ├── page.tsx        # Página inicial (/)
│   ├── globals.css     # Tailwind + design tokens (@theme)
│   └── favicon.ico
├── public/             # Arquivos estáticos (SVGs)
├── next.config.ts      # Configuração do Next (Turbopack + Tailwind)
├── eslint.config.mjs
├── tsconfig.json
├── CLAUDE.md           # Convenções do projeto para o Claude Code
└── AGENTS.md           # Regras do Next.js para assistentes de IA
```

Pastas previstas no `CLAUDE.md`, ainda não criadas: `actions/` (Server Actions), `components/`, `components/ui/` (shadcn), `lib/` e `types/`.

## Convenções

- Server Components por padrão. Use `'use client'` só quando precisar de hooks, eventos ou APIs do navegador.
- Estilização só com Tailwind. Novos design tokens vão no bloco `@theme` de `app/globals.css`.
- Arquivos em kebab-case; componentes em PascalCase.
- Sem `any` explícito: use `unknown` com type guard.
- Branches: `feat/`, `fix/`, `chore/` + descrição em kebab-case.
- Commits em inglês, no imperativo (ex.: `add OAuth callback handler`).

Mais detalhes em [`CLAUDE.md`](./CLAUDE.md).

## Notas sobre o Next.js 16

- O arquivo `middleware.ts` foi renomeado para **`proxy.ts`** nesta versão.
- A documentação da versão instalada fica em `node_modules/next/dist/docs/`.
- Imagens externas precisam ser liberadas em `images.remotePatterns` no `next.config.ts`.
