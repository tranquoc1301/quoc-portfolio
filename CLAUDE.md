# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

# Portfolio

Personal portfolio of Tran Quoc, available in three languages (en / vi / ja). Built with Next.js 16 App Router, React 19, Tailwind CSS 4 and TypeScript. Deployed on Vercel.

## Commands

The package manager is **bun** (`bun.lock`). Do not use npm or yarn.

```bash
bun install
bun dev        # next dev
bun run build  # next build
bun run lint   # eslint
```

There is no test runner. After changes, run `bun run lint` and `bun run build` to verify.

## Architecture

- `app/[lang]/` — all pages live under the locale segment (`page.tsx`, `experience/page.tsx`, `layout.tsx`).
- `proxy.ts` — replaces the old Next.js `middleware.ts`. Redirects paths without a locale to `/{locale}` based on the `Accept-Language` header (default `en`).
- `content/i18n.ts` — `locales`, `defaultLocale`, the `Locale` type and `Text` (`Record<Locale, string>`).
- `content/dictionaries/{en,vi,ja}.ts` — UI strings. `en.ts` defines the `Dictionary` type; `vi` and `ja` must match it.
- `content/site.ts` — content data (profile, projects, experience, skills). Every displayed string uses `Text` with all three languages.
- `components/` — shared components; `components/ui/` has the shadcn/ui components (Base UI, `components.json`) and holds shared Tailwind class strings in `styles.ts`.
- `components/sections/` — server components for the home page sections (hero, projects, about, skills, contact, footer); `app/[lang]/page.tsx` only composes them.
- `app/global-not-found.tsx` — 404 for every URL that matches no route (enabled by `experimental.globalNotFound`). It is needed because the root layout lives under `[lang]`, so it cannot wrap unmatched URLs. `app/[lang]/error.tsx` handles errors inside a page.
- `content/seo.ts` — `siteUrl`, `pagePaths` and `pageMetadata()` (title, canonical, hreflang with `x-default`, Open Graph, Twitter). Use it for every page's `generateMetadata`; a page's `openGraph` replaces its parent's, so never set it by hand. `app/sitemap.ts` and `app/robots.ts` read from it. The Open Graph image lives in `app/[lang]/opengraph-image.tsx`, and `twitter-image.tsx` beside it re-exports it; each child segment that sets its own metadata (`experience/`) re-exports it in both files. The home page also renders Person JSON-LD (`components/json-ld.tsx`).
- `app/global-error.tsx` — fallback when the root layout itself fails; it has its own `<html>`/`<body>`. Both it and `global-not-found` render `components/status-view.tsx`, which shows every language in the prerendered HTML (they get no params) and narrows to the locale in the URL after mount; keep that order, switching during hydration throws React error #418.
- Tailwind runs through the `@tailwindcss/turbopack` loader configured for `*.css` in `next.config.ts`, not PostCSS (there is no `postcss.config`). Theme tokens live in `app/globals.css`.
- Animation: prefer CSS; use Motion (`motion/react`) only for layout and exit animations. Wrap `m.*` elements (never `motion.*`) in `components/motion-provider.tsx`, which loads the features lazily and respects reduced motion.
- Icons come from `lucide-react`. shadcn's stock classes assume other meanings for `accent` and `muted`: after `bunx shadcn@latest add`, restyle the new component with this site's tokens.
- `app/actions.ts` — `sendMessage` server action for the contact form (nodemailer + Gmail, `website` honeypot, validation and in-memory rate limiting).
- `public/projects/` — project screenshots; `public/icons/` — technology icons.

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, so follow the Cache Components model when fetching data or using dynamic APIs (`headers()`, etc.). Read the docs in `node_modules/next/dist/docs/` before writing Next.js code.

## Conventions

- When adding or editing content, update **all three languages** (en, vi, ja). A new key in `Dictionary` must also be added to `vi.ts` and `ja.ts`.
- Adding a locale: edit `content/i18n.ts` and `content/dictionaries/index.ts`, add the new `content/dictionaries/<locale>.ts`, add its name and icon in `components/language-menu.tsx`, add its Open Graph locale to `ogLocales` in `content/seo.ts`, and translate every `Text` value in `content/site.ts`; `proxy.ts` picks it up automatically.
- Import alias: `@/` points to the repo root (e.g. `@/content/site`).
- Colors use the tokens in `@theme` in `app/globals.css` (`bg`, `surface`, `fg`, `muted`, `line`, `accent`, `on-accent`, `linkedin`) with `light-dark()`, plus `overlay` (modal backdrop) and `tile` (white behind logos), both the same in both themes. Do not hardcode colors.
- Keep the UI minimal; ask before adding a new UI library (`lucide-react` for icons and shadcn/ui on `@base-ui/react` are already available).
- Put new project images in `public/projects/` and reference them through the `image` field in `content/site.ts`.

## Code review

Code is reviewed with CodeRabbit. Before opening a PR, run `coderabbit review --base main` on the feature branch. Review rules live in `.coderabbit.yaml` (profile, path filters and per-path instructions); keep them in sync with the conventions above when those change.

## Environment variables

Copy `.env.example` to `.env`:

- `GMAIL_USER` — Gmail account that sends contact form messages.
- `GMAIL_APP_PASSWORD` — Google App Password (requires 2-Step Verification).
- `NEXT_PUBLIC_SITE_URL` — public origin (e.g. `https://example.com`) for canonical URLs, sitemap and social previews. Falls back to the Vercel production URL, then `http://localhost:3000`.

Never commit `.env`. If `GMAIL_USER` or `GMAIL_APP_PASSWORD` is missing, the contact form returns the `failed` status.
