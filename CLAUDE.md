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
bun run smoke  # checks the production build over HTTP; build first
```

There is no test runner. After changes, run `bun run lint`, `bun run build` and `bun run smoke` to verify. `scripts/smoke.ts` checks every sitemap URL, 404s, locale redirects and the `proxy.ts` matcher; CI runs it too.

## Architecture

- `app/[lang]/` — all pages live under the locale segment (`page.tsx`, `experience/page.tsx`, `projects/[slug]/page.tsx`, `layout.tsx`). A project page's `ensureStatic = "navigation"` is what makes an unknown slug answer 404 instead of 200.
- `proxy.ts` — replaces the old Next.js `middleware.ts`. Redirects paths without a locale to `/{locale}` based on the `Accept-Language` header (default `en`). Its `matcher` skips URLs that already have a locale; Next.js needs a literal there, so the locales are listed by hand.
- `content/i18n.ts` — `locales`, `defaultLocale`, the `Locale` type and `Text` (`Record<Locale, string>`).
- `content/dictionaries/{en,vi,ja}.ts` — UI strings. `en.ts` defines the `Dictionary` type; `vi` and `ja` must match it. Never import them (types aside) in a client component: that ships all three languages to every visitor.
- `content/status.ts` — strings of the 404 and error pages, kept apart because those pages are client components.
- `content/site.ts` — content data (profile, projects, experience, skills, education). Every displayed string uses `Text` with all three languages.
- `components/` — shared components; `components/ui/` has the shadcn/ui components (Base UI, `components.json`) and holds shared Tailwind class strings in `styles.ts`.
- `components/sections/` — server components for the home page sections (hero, about, projects, skills, education, contact, footer); `app/[lang]/page.tsx` only composes them.
- `lib/` — `locale.ts` has `getLocale()`, the locale in the URL or a 404: use it in every page and layout. `contact.ts` has the limits, field names and types shared by the contact form and its server action. `home-url.ts` keeps the skill filter in the URL (`?skill=`), so the language menu can carry it over. `utils.ts` only serves the shadcn alias.
- `app/global-not-found.tsx` — 404 for every URL that matches no route (enabled by `experimental.globalNotFound`). It is needed because the root layout lives under `[lang]`, so it cannot wrap unmatched URLs. `app/[lang]/error.tsx` handles errors inside a page.
- `content/seo.ts` — `siteUrl`, `pagePaths` and `pageMetadata()` (title, canonical, hreflang with `x-default`, Open Graph, Twitter). Use it for every page's `generateMetadata`; a page's `openGraph` replaces its parent's, so never set it by hand. `app/sitemap.ts` and `app/robots.ts` read from it. The Open Graph image lives in `app/[lang]/opengraph-image.tsx`; each child segment that sets its own metadata (`experience/`, `projects/[slug]/`) re-exports it. Next.js fills the Twitter card from Open Graph, so add no `twitter` metadata or images. The home page also renders ProfilePage JSON-LD (`components/json-ld.tsx`) and each project page SoftwareSourceCode; both point at the same Person through `personId`.
- `app/global-error.tsx` — fallback when the root layout itself fails; it has its own `<html>`/`<body>`. It, `global-not-found`, `app/[lang]/not-found.tsx` (for `notFound()` inside a page) and `app/[lang]/error.tsx` all render `components/status-view.tsx`, which shows every language in the prerendered HTML (the global pages get no params) and narrows to the locale in the URL after hydration; keep its server snapshot `undefined`, since reading the URL while hydrating throws React error #418.
- Tailwind runs through the `@tailwindcss/turbopack` loader configured for `*.css` in `next.config.ts`, not PostCSS (there is no `postcss.config`). Theme tokens live in `app/globals.css`.
- Animation: prefer CSS; use Motion (`motion/react`) only for layout and exit animations. Wrap `m.*` elements (never `motion.*`) in `components/motion-provider.tsx`, which loads the features lazily and respects reduced motion. It loads nothing below `sm`, where everything animated is hidden; an element shown on phones would appear there without its animation.
- Icons come from `lucide-react`. shadcn's stock classes assume other meanings for `accent` and `muted`: after `bunx shadcn@latest add`, restyle the new component with this site's tokens.
- `app/actions.ts` — `sendMessage` server action for the contact form (nodemailer + Gmail, `website` honeypot, validation and in-memory rate limiting). It works without JavaScript too, so the form's first render has to use the state it returns.
- `public/projects/` — project screenshots; `public/icons/` — technology icons; `public/education/` — school logos.
- Logo: `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png` are the browser and home screen icons; `components/logo-mark.tsx` draws the same Q in the header with the theme tokens. Change them together.

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, so follow the Cache Components model when fetching data or using dynamic APIs (`headers()`, etc.). Read the docs in `node_modules/next/dist/docs/` before writing Next.js code.

## Conventions

- When adding or editing content, update **all three languages** (en, vi, ja). A new key in `Dictionary` must also be added to `vi.ts` and `ja.ts`.
- In `content/site.ts`, type every field a visitor reads as `Text`, never `string`, including short ones such as labels, units and captions ("English" was once left untranslated this way). If a value is the same in all languages (GPA, JLPT), still write it three times. Plain `string` is only for proper names, job titles (`role` stays in English on purpose), numbers, technology names, slugs, URLs and file paths. Before finishing a content change, check every new `string` field against this rule.
- Adding a locale: edit `content/i18n.ts` and `content/dictionaries/index.ts`, add the new `content/dictionaries/<locale>.ts`, add its name and icon in `components/language-menu.tsx`, add its Open Graph locale to `ogLocales` in `content/seo.ts`, translate `content/status.ts` and every `Text` value in `content/site.ts`, and add it to the `matcher` in `proxy.ts`.
- Import alias: `@/` points to the repo root (e.g. `@/content/site`).
- Colors use the tokens in `@theme` in `app/globals.css` (`bg`, `surface`, `fg`, `muted`, `line`, `accent`, `on-accent`, `linkedin`, `input-border`, `placeholder`, `success`, `error`, `warning`, `tag-bg`, `tag-fg`, and `tile`, the light backing behind logos) with `light-dark()`, plus `overlay` (modal backdrop), the same in both themes. Do not hardcode colors.
- Keep the UI minimal; ask before adding a new UI library (`lucide-react` for icons and shadcn/ui on `@base-ui/react` are already available).
- A new project in `content/site.ts` gets its page, sitemap entries and hreflang from its `slug`; do not change a published slug.
- Put new project images in `public/projects/` and import them in `content/site.ts` for the `image` field, so Next.js knows their size. `preview` sets the crop of the home page card; its `sizes` must match the width in `crop`.

## Code review

Code is reviewed with CodeRabbit. Before opening a PR, run `coderabbit review --base main` on the feature branch. Review rules live in `.coderabbit.yaml` (profile, path filters and per-path instructions); keep them in sync with the conventions above when those change.

## Environment variables

Copy `.env.example` to `.env`:

- `GMAIL_USER` — Gmail account that sends contact form messages.
- `GMAIL_APP_PASSWORD` — Google App Password (requires 2-Step Verification).
- `NEXT_PUBLIC_SITE_URL` — public origin (e.g. `https://example.com`) for canonical URLs, sitemap and social previews. Falls back to the Vercel production URL, then `http://localhost:3000`.

Never commit `.env`. If `GMAIL_USER` or `GMAIL_APP_PASSWORD` is missing, the contact form returns the `failed` status.
