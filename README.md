# 🐾 PetAmigo

Site institucional (landing page) de um petshop, com **Next.js 16**, **React 19**, **TypeScript** e **Tailwind CSS 4**.

É uma página única e responsiva, em português, que apresenta o petshop e leva o visitante a agendar pelo WhatsApp. Não há backend, banco de dados nem formulários: todo o conteúdo está no código.

> **Conteúdo de exemplo:** confira e troque telefone, WhatsApp, endereço, números e depoimentos antes de publicar.

## Seções da página

| Seção | Âncora | Componente |
|-------|--------|------------|
| Cabeçalho fixo com menu e botão "Agendar" | – | `site-header.tsx` |
| Destaque inicial com chamada para o WhatsApp | – | `hero-section.tsx` |
| Serviços: banho e tosa, veterinário, hotelzinho e pet shop | `#servicos` | `services-section.tsx` |
| Sobre, com números do petshop | `#sobre` | `about-section.tsx` |
| Depoimentos de tutores | `#depoimentos` | `testimonials-section.tsx` |
| Contato: endereço, telefone e horário | `#contato` | `contact-section.tsx` |
| Rodapé | – | `site-footer.tsx` |

No celular, os links do menu ficam ocultos e só o botão "Agendar" aparece.

## Tecnologias

| Tecnologia | Versão | Uso no projeto |
|------------|--------|----------------|
| Next.js | 16.5.0 | App Router e Turbopack, com `cacheComponents` e `partialPrefetching` ativos |
| React | 19.3.1 | Só Server Components; nenhum componente usa `'use client'` |
| TypeScript | 5 | Modo `strict`, alias `@/*` apontando para a raiz |
| Tailwind CSS | 4.3.3 | Configurado no CSS, sem `tailwind.config.ts` |
| ESLint | 10 | Regras do `eslint-config-next` |

## Como rodar

Você precisa do Node.js 20.9 ou superior e do npm.

```bash
git clone https://github.com/danilomv-alt/projeto_cc.git
cd projeto_cc
npm install
npm run dev
```

Depois, abra [http://localhost:3000](http://localhost:3000). Nenhuma variável de ambiente é necessária.

## Scripts

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento na porta 3000 |
| `npm run build` | Gera o build de produção |
| `npm run start` | Serve o build de produção |
| `npm run lint` | Roda o ESLint |
| `npm run type-check` | Gera os tipos de rota do Next.js e verifica os tipos |

## Estrutura

```
├── app/
│   ├── layout.tsx         # Layout raiz: fontes Geist, idioma e metadata
│   ├── page.tsx           # Página inicial, que monta as seções
│   └── globals.css        # Tailwind e cores da marca
├── components/            # Seções da página, cabeçalho e rodapé
├── lib/
│   └── site-config.ts     # Nome, contatos, horários e menu
├── public/                # Arquivos estáticos
├── next.config.ts
├── CLAUDE.md              # Convenções do projeto
└── AGENTS.md              # Regras do Next.js para assistentes de IA
```

## Como personalizar

| Para mudar | Edite |
|------------|-------|
| Nome, slogan, telefone, WhatsApp, endereço, horários e menu | `lib/site-config.ts` |
| Serviços | `components/services-section.tsx` |
| Texto e números do "Sobre" | `components/about-section.tsx` |
| Depoimentos | `components/testimonials-section.tsx` |
| Cores da marca (`brand`, `brand-dark`, `cream`) | Bloco `@theme` em `app/globals.css` |
| Título e descrição da aba e dos buscadores | `metadata` em `app/layout.tsx` |

O nome "PetAmigo" também aparece no título em `app/layout.tsx`, que não usa o `site-config.ts`.

## Convenções

- Server Components por padrão; `'use client'` só para hooks, eventos ou APIs do navegador.
- Estilos só com Tailwind.
- Arquivos em kebab-case e componentes em PascalCase.
- Sem `any` explícito.
- Branches com `feat/`, `fix/` ou `chore/`; commits em inglês, no imperativo.

Antes de enviar mudanças, rode `npm run type-check && npm run lint`. O [`CLAUDE.md`](./CLAUDE.md) traz as convenções completas e cita ferramentas ainda não instaladas, como shadcn/ui, React Hook Form, Zod e Supabase.
