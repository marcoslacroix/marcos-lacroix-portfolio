# Portfólio Pessoal — Marcos Daniel Maximenco Lacroix

Site de portfólio pessoal minimalista, responsivo e orientado a performance, construído com **Astro** e **Tailwind CSS**, pronto para deploy estático na **Vercel**.

## Stack & Arquitetura

- **Astro (Static Output)**: HTML semântico, zero JavaScript desnecessário no cliente, SEO completo e JSON-LD (`Person`).
- **Tailwind CSS v4**: Design minimalista com suporte nativo a tema escuro/claro (sem flash de carregamento).
- **Dados Desacoplados (`src/data/`)**: Todas as informações de perfil, métricas, experiências e projetos ficam isoladas em arquivos TypeScript tipados para facilitar manutenção futura.

## Estrutura do Projeto

```text
marcos-lacroix-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.astro
│   │   ├── Contact.astro
│   │   ├── ExperienceTimeline.astro
│   │   ├── FeaturedProjects.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   └── Icon.astro
│   ├── data/
│   │   ├── experience.ts    # Linha do tempo de experiências profissionais
│   │   ├── profile.ts       # Resumo, métricas, skills, formação e links
│   │   └── projects.ts      # Projetos em destaque (observability-hub, agy-ops-hub, github-triagem-vagas)
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── vercel.json
```

## Comandos Locais

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento (http://localhost:4321)
npm run dev

# Gerar build estático de produção (pasta dist/)
npm run build

# Visualizar build de produção localmente
npm run preview
```

## Deploy na Vercel

O projeto já inclui `vercel.json` pré-configurado com headers de segurança e cache imutável para assets:

1. Suba este diretório para um repositório Git (GitHub / GitLab / Bitbucket) e importe na [Vercel](https://vercel.com/new), **ou**
2. Execute via Vercel CLI:
   ```bash
   npx vercel --prod
   ```

> Lembre-se de atualizar a propriedade `site` em `astro.config.mjs` caso utilize um domínio customizado.
