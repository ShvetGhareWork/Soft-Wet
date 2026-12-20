# Shvet's HLD/LLD Notes

Minimalist personal engineering revision notes for distributed systems, Java/Spring internals, caching, microservices, and design patterns.

## Stack

- Vite + React + TypeScript
- Plain CSS with CSS variables (`src/styles/tokens.css`, `src/styles/global.css`)
- `react-router-dom` for client-side routing
- `react-markdown` + `remark-gfm` + `prismjs` for markdown rendering and syntax highlighting
- `flexsearch` for client-side full-text search
- Build-time markdown loading via `import.meta.glob` (`content/<section>/<topic>.md`)

## Structure

- `content/` — Markdown notes grouped by section (`distributed-systems`, `java-and-spring`, `messaging-and-caching`, `microservices`, `design-patterns`)
- `public/pages/` — Original handwritten notebook pages (`page-01.png`–`page-20.png`)
- `screens/` — Stitch HTML reference screens
- `src/` — Application source, components, pages, and styles
- `vercel.json` — SPA fallback rewrite to `/index.html`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```
