# Nest Concept Web

Turkish marketing site for **Nest Concept** (architecture, landscape, construction). Built with VitePress and a custom Vue 3 theme as a single-page landing experience.

## Requirements

- [Bun](https://bun.sh) `>= 1.0`

## Setup

```bash
bun install
```

## Scripts

| Command | Purpose |
| --- | --- |
| `bun run docs:dev` | Local dev server |
| `bun run docs:build` | Production build + sitemap |
| `bun run docs:preview` | Preview the production build |
| `bun run lint` | ESLint |
| `bun run typecheck` | `vue-tsc` |
| `bun run test:smoke` | Playwright smoke tests |
| `bun run ci` | Lint + typecheck + build |

## Deploy

- **Vercel**: uses [`vercel.json`](vercel.json) (`docs:build` → `dist`)
- **Docker**: [`Dockerfile`](Dockerfile) builds with Bun, serves with nginx ([`nginx.conf`](nginx.conf))

Production domain expected by SEO/sitemap: `https://nest-concept.com`

## Content notes

Copy and project images live in Vue components under `.vitepress/theme/components/`. Update portfolio entries in `Projects.vue` and services in `Services.vue`.

## Later (Phase 4)

Add a CMS, multi-page case studies, or analytics only when content velocity or traffic needs justify it.
