# AFTERGLOW — Design & Product Concept
## Portfólio de Diôgo Mardoqueu · Full Stack Developer

> Documento de concepção. Toda decisão de implementação deriva daqui.

---

## 1. Conceito Artístico

**Nome do conceito: "Afterglow" (fósforo âmbar).**

A metáfora central é o **terminal de fósforo âmbar** — os monitores monocromáticos dos anos 80 cuja luz quente persistia na tela depois de desligados. É a estética de quem vive dentro do terminal, refinada com sensibilidade editorial contemporânea.

Por que funciona para o Diôgo:
- Ele transita entre **design (4 anos)** e **engenharia** — o site precisa provar isso sem dizer.
- Âmbar sobre preto é **técnico sem ser clichê**: foge do roxo Linear, do azul Stripe, do verde Matrix.
- A luz quente sobre fundo frio cria sofisticação (contraste de temperatura, não de saturação).

**Princípios de direção de arte:**
1. **Escuridão como material** — o preto não é ausência, é a superfície onde a luz âmbar trabalha.
2. **Uma cor só** — o âmbar é a única voz cromática. Hierarquia vem de tipografia e espaço, não de cores.
3. **Editorial encontra monoespaçado** — serifa display para momentos humanos, mono para momentos de máquina.
4. **Movimento como física, não decoração** — tudo tem massa, inércia e propósito.
5. **Silêncio generoso** — espaço em branco (em preto) é o maior sinal de confiança.

---

## 2. Sistema de Cores

Definido em OKLCH para controle perceptual. Modo escuro é o **canônico**; claro é derivado ("papel e tinta").

### Dark (canônico)
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `oklch(0.145 0.004 80)` ≈ #0B0A08 | fundo base (preto quente) |
| `--bg-raised` | `oklch(0.185 0.005 80)` | cards, superfícies |
| `--bg-overlay` | `oklch(0.22 0.006 80)` | popovers, palette |
| `--border` | `oklch(0.28 0.008 80 / 60%)` | hairlines 1px |
| `--fg` | `oklch(0.93 0.01 90)` ≈ #ECE8DF | texto principal (marfim quente) |
| `--fg-muted` | `oklch(0.68 0.015 85)` | texto secundário |
| `--fg-subtle` | `oklch(0.52 0.012 85)` | labels, meta |
| `--accent` | `oklch(0.78 0.13 75)` ≈ #E8A33D | âmbar — links, foco, realces |
| `--accent-dim` | `oklch(0.78 0.13 75 / 12%)` | fundos de destaque |

### Light ("papel e tinta")
Papel `oklch(0.97 0.006 85)`, tinta `oklch(0.22 0.01 80)`, âmbar escurecido `oklch(0.55 0.12 70)` para manter AA.

**Regras:** âmbar nunca em blocos grandes; máximo ~5% da área visível. Contraste mínimo AA em todo par texto/fundo (âmbar sobre preto: 8.2:1 ✓).

---

## 3. Tipografia

| Papel | Fonte | Uso |
|---|---|---|
| Display | **Instrument Serif** (italic para ênfase) | h1/h2, momentos narrativos |
| UI/Texto | **Geist Sans** | corpo, navegação, cards |
| Máquina | **Geist Mono** | labels, código, dados do GitHub, terminal |

**Escala (desktop → mobile):** display clamp(3rem→7rem), h2 clamp(2→3.5rem), corpo 1rem/1.7, mono-labels 0.75rem tracking 0.08em uppercase.

A assinatura tipográfica do site: **frases display em serifa com uma palavra em itálico âmbar** ("Building *interfaces* that feel inevitable").

---

## 4. Grid & Espaçamento

- Container máx **1200px**, gutter 24px (mobile) / 48px (desktop).
- Grid 12 colunas; seções usam assimetria deliberada (ex.: título 5 col, conteúdo 6 col, 1 de respiro).
- Escala de espaço: 4px base → seções separadas por **128–192px** vertical.
- Hairlines de 1px como dispositivo de layout (herança editorial): réguas horizontais com labels mono numeradas (`01 / SOBRE`).

---

## 5. Linguagem Visual & Componentes

- **Réguas numeradas**: cada seção abre com hairline + índice mono (`02 — PROJETOS`). Cria ritmo de documento técnico.
- **Fundo tecnológico discreto**: campo de "phosphor dust" — pontos âmbar de 1px a opacidade ≤4%, deriva lenta via canvas; desligado em `prefers-reduced-motion` e mobile.
- **Cards**: fundo raised, borda hairline, radius 12px, hover = borda esquenta para âmbar 40% + translateY(-2px). Nunca sombras pesadas.
- **Botões**: primário = âmbar sólido com texto preto; fantasma = hairline. Ambos com "magnetic hover" sutil (desktop).
- **Cursor custom (desktop)**: ponto âmbar de 6px com anel que expande sobre interativos; nativo permanece para acessibilidade (mix-blend-mode).
- **Foco visível**: anel âmbar 2px offset 3px, sempre.

---

## 6. Motion — Guia de Animação

**Física padrão:** springs (stiffness 260, damping 30) para micro; ease `[0.22, 1, 0.36, 1]` (quintic out) 0.7–0.9s para reveals.

| Momento | Animação |
|---|---|
| Loading | Cortina preta; nome em serifa "acende" como fósforo (opacity+blur), régua âmbar varre, cortina sobe. ≤1.4s, só na primeira visita (sessionStorage) |
| Hero | Título entra por linhas (clip-path), stagger 80ms; meta mono digitada |
| Scroll reveal | fade + rise 24px, once, viewport margin -15% |
| Parallax | Apenas 2 camadas no hero (dust + título), deslocamento ≤6% |
| Hover cards | borda esquenta, thumb escala 1.03 |
| Command palette | scale 0.98→1 + fade, 180ms |
| Transições de página | fade cruzado 250ms (View Transitions quando suportado) |

**Regra absoluta:** `prefers-reduced-motion` desativa parallax, dust, typing, cursor custom; reveals viram fades simples de 200ms. Nenhuma animação em propriedade que cause layout (só transform/opacity/clip-path).

---

## 7. Estratégia de UX & User Journey

**Personas:** (1) Recrutador tech — 45s de atenção, quer senioridade percebida e projetos; (2) Tech lead — quer código, arquitetura, GitHub; (3) Cliente freelance — quer confiança e contato fácil.

**Jornada (home única com profundidade):**
1. **0–5s** — Hero: nome, cargo, uma frase forte. Impacto imediato.
2. **5–30s** — Prova: projetos em destaque com thumbnails premium.
3. **30–90s** — História: sobre (storytelling), stack, timeline.
4. **90s+** — Profundidade: GitHub vivo, blog, roadmap, certificados.
5. **Saída:** contato sempre a um scroll ou `⌘K` de distância; CV baixável.

**Sitemap:**
```
/                    Home (hero → prova → história → contato)
/projects            Índice com busca, filtros e categorias
/projects/[slug]     Estudo de caso (problema→solução→arquitetura→aprendizados)
/blog                Índice MDX
/blog/[slug]         Artigo
/admin               CMS (protegido por senha)
/404                 Página custom
sitemap.xml, robots.txt, manifest, OG dinâmico
```

---

## 8. Wireframes Textuais (resumo)

**HOME:**
```
[nav fixa: logo-monograma · projetos · blog · sobre · ⌘K · theme · CV]
HERO   — label mono "FULL STACK DEVELOPER · BRASIL" (digitado)
         display serif 2 linhas c/ itálico âmbar
         sub 1 linha · stack ticker mono · CTA duplo (Projetos / GitHub)
         canto: status "disponível" + scroll hint
01/SELECTED WORK — 2 projetos hero (cards grandes assimétricos)
                   + 4 em grid 2col → link "todos os projetos"
02/ABOUT  — narrativa 3 atos (design→código→saúde digital) c/ timeline interativa
03/STACK  — "constelação" em camadas: colunas por domínio, hover expande
            proficiência com barras hairline (não %) 
04/GITHUB — dados vivos: contribuições (heatmap custom), linguagens, repos
05/NOW    — atualmente estudando + roadmap + certificados (accordion)
06/CONTACT— display serif "Vamos construir algo" + form + email + socials
[footer: mono, colophon "design & code by me", année]
```

**PROJETO [slug]:** hero c/ meta (papel, ano, stack) → problema → solução → arquitetura (diagrama textual estilizado) → desafios → aprendizados → prev/next.

---

## 9. Arquitetura Técnica

```
src/
  app/                # rotas, metadata, OG, sitemap, robots
  components/
    ui/               # primitivos (button, card, input, badge…)
    effects/          # cursor, dust, reveal, magnetic, loader
    layout/           # navbar, footer, section-heading
  features/           # hero, about, stack, projects, github, blog, contact, admin, terminal, command-palette
  content/            # projects/*.json, posts/*.mdx, profile.json (fonte única p/ CMS)
  lib/                # github.ts (fetch cacheado), mdx.ts, utils.ts
  hooks/              # useReducedMotion, useMagnetic, useKeyboard…
  config/             # site.ts (metadata, links)
  types/
```

**Decisões:**
- **Server Components por padrão**; client apenas onde há interação/motion.
- **GitHub**: fetch server-side com `revalidate: 3600` (ISR) — dados "vivos" sem custo de cliente; heatmap de contribuições via API GraphQL se `GITHUB_TOKEN` presente, fallback REST.
- **Conteúdo file-based** (`content/`): projetos e perfil em JSON, posts em MDX. O CMS `/admin` edita esses arquivos via API routes (auth por `ADMIN_PASSWORD`). Em produção Vercel (FS read-only) o admin exporta o JSON para commit — documentado.
- **Formulário**: React Hook Form + Zod → API route → Resend (se `RESEND_API_KEY`) com fallback mailto.
- **Performance**: fontes via `next/font` (zero layout shift), imagens `next/image`, dust em canvas com rAF pausado fora do viewport, dynamic import para palette/terminal/admin, zero libs de scroll (IntersectionObserver + Motion).

**Metas Lighthouse:** Perf ≥95 · A11y 100 · SEO 100 · BP 100.

---

## 10. SEO & Acessibilidade

- Metadata dinâmica por rota, `Schema.org/Person` + `CreativeWork` por projeto, OG image gerada (`next/og`) no estilo do site, Twitter Cards, canonical, sitemap/robots gerados.
- Navegação 100% por teclado (palette incluída), aria-labels, landmarks semânticos, skip-link, contraste AA+, foco visível âmbar, `prefers-reduced-motion` respeitado em todos os efeitos.
