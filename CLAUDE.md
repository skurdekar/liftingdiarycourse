# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Production build
npm run lint     # Run ESLint
```

No test framework is configured yet.

## Architecture

This is a **Next.js 16 App Router** project with TypeScript, React 19, and Tailwind CSS v4.

- `src/app/` — App Router pages and layouts. `layout.tsx` is the root layout; `page.tsx` is the home route.
- Path alias `@/*` maps to `src/*`.
- Styling uses Tailwind CSS v4 (configured via PostCSS, no `tailwind.config` file needed).
- Fonts are loaded via `next/font/google` (Geist and Geist Mono) as CSS variables `--font-geist-sans` and `--font-geist-mono`.
