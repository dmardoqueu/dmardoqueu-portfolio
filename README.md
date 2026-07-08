# dmardoqueu.dev — Portfólio

Portfólio de **Diôgo Mardoqueu**, Full Stack Developer. Design system próprio ("Afterglow" — fósforo âmbar sobre preto quente), construído como um produto digital completo.

> A concepção completa (direção de arte, paleta, tipografia, motion, UX, arquitetura) está em [`docs/DESIGN.md`](docs/DESIGN.md).

## Stack

- **Next.js 16** (App Router, Server Components, ISR) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (design tokens em `@theme` / OKLCH)
- **Motion** (Framer Motion 12) — springs calibradas, `prefers-reduced-motion` respeitado
- **MDX** (blog) · **React Hook Form + Zod** (formulários) · **Vercel Analytics + Speed Insights**

## Rodando

```bash
npm install
cp .env.example .env.local   # preencha ADMIN_PASSWORD (e opcionais)
npm run dev
```

## Funcionalidades

- Home com hero animada, projetos em destaque, storytelling, stack interativa, GitHub ao vivo, roadmap e contato
- `/projects` com busca e filtros; estudo de caso por projeto (problema → solução → arquitetura → aprendizados)
- `/blog` em MDX com SEO completo
- **⌘K / Ctrl+K** — command palette com busca global · **Ctrl+`** — terminal interativo
- `/admin` — CMS local: edita perfil, projetos e artigos sem tocar em código (grava em `src/content/`; na Vercel edite localmente e publique com `git push`)
- Tema claro/escuro, cursor customizado, loading screen, 404 própria
- SEO: Schema.org (Person, BlogPosting, SoftwareSourceCode), OG image dinâmica, sitemap, robots, canonical

## Conteúdo

Todo o conteúdo vive em `src/content/`:

- `profile.json` — textos do site (hero, sobre, timeline, stack, roadmap, certificados)
- `projects.json` — estudos de caso (campos `todo` marcam o que falta completar)
- `posts/*.mdx` — artigos do blog (`draft: true` esconde da listagem)

## Pendências (marcadas no código com TODO)

- [ ] Confirmar slug do LinkedIn em `src/config/site.ts`
- [ ] Trocar `site.url` pelo domínio final
- [ ] Colocar o PDF do currículo em `public/cv-diogo-mardoqueu.pdf`
- [ ] Revisar os campos `todo` em `src/content/projects.json`
