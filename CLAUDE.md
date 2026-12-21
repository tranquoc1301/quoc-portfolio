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
- `components/` — shared components; `components/ui/` wraps `@base-ui/react` (dialog, menu).
- Tailwind runs through the `@tailwindcss/turbopack` loader configured for `*.css` in `next.config.ts`, not PostCSS (there is no `postcss.config`). Theme tokens live in `app/globals.css`.
- Icons come from `lucide-react`; `@base-ui/react` is only used behind the wrappers in `components/ui/`.
- `app/actions.ts` — `sendMessage` server action for the contact form (nodemailer + Gmail, `website` honeypot, validation and in-memory rate limiting).
- `public/projects/` — project screenshots; `public/icons/` — technology icons.

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, so follow the Cache Components model when fetching data or using dynamic APIs (`headers()`, etc.). Read the docs in `node_modules/next/dist/docs/` before writing Next.js code.

## Conventions

- When adding or editing content, update **all three languages** (en, vi, ja). A new key in `Dictionary` must also be added to `vi.ts` and `ja.ts`.
- Adding a locale: edit `content/i18n.ts` and `content/dictionaries/index.ts`, add the new `content/dictionaries/<locale>.ts`, add its name and icon in `components/language-menu.tsx`, and translate every `Text` value in `content/site.ts`; `proxy.ts` picks it up automatically.
- Import alias: `@/` points to the repo root (e.g. `@/content/site`).
- Colors use the tokens in `@theme` in `app/globals.css` (`bg`, `surface`, `fg`, `muted`, `line`, `accent`, `on-accent`) with `light-dark()`. Do not hardcode colors.
- Keep the UI minimal; ask before adding a new UI library (`lucide-react` for icons and `@base-ui/react` are already available).
- Put new project images in `public/projects/` and reference them through the `image` field in `content/site.ts`.

## Code review

Code is reviewed with CodeRabbit. Before opening a PR, run `coderabbit review --base main` on the feature branch. Review rules live in `.coderabbit.yaml` (profile, path filters and per-path instructions); keep them in sync with the conventions above when those change.

## Environment variables

Copy `.env.example` to `.env`:

- `GMAIL_USER` — Gmail account that sends contact form messages.
- `GMAIL_APP_PASSWORD` — Google App Password (requires 2-Step Verification).

Never commit `.env`. If either variable is missing, the contact form returns the `failed` status.
