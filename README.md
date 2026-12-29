# Quoc Portfolio

Personal portfolio of Tran Quoc, available in three languages: **English**, **Tiếng Việt** and **日本語**.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript, and deployed on Vercel.

## Features

- Multilingual routes (`/en`, `/vi`, `/ja`); `proxy.ts` redirects to the right locale based on the `Accept-Language` header.
- Home page with hero, about, projects, skills, education and contact sections, plus a separate experience page and one page per project.
- Contact form that sends real email through Gmail SMTP (nodemailer), with a honeypot field, validation and in-memory rate limiting.
- Full SEO setup: metadata, canonical URLs, hreflang, Open Graph, Twitter cards, sitemap, robots and JSON-LD.
- Localized 404 and error pages.
- Light and dark themes that follow the OS setting until the visitor picks one with the theme toggle, using `light-dark()` and the color tokens in `app/globals.css`.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Partial Prefetching)
- React 19, TypeScript
- Tailwind CSS 4 (through `@tailwindcss/turbopack`)
- [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com), [cn](https://github.com/shadcn-ui/cn) for class merging, and [lucide-react](https://lucide.dev)
- [Motion](https://motion.dev) for layout and exit animations
- nodemailer

## Getting started

Requires [Bun](https://bun.sh). The project uses `bun.lock`; do not use npm or yarn.

```bash
bun install
cp .env.example .env   # then fill in the variables below
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

### Commands

| Command         | Description                |
| --------------- | -------------------------- |
| `bun dev`       | Start the dev server       |
| `bun run build` | Create a production build  |
| `bun start`     | Serve the production build |
| `bun run lint`  | Run ESLint                 |
| `bun run smoke` | Check the production build |

There is no test runner. After making changes, run `bun run lint`, `bun run build` and `bun run smoke` (it checks pages, 404s and locale redirects on the build).

### Environment variables

| Variable               | Description                                                                                                                                                       |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GMAIL_USER`           | Gmail account that sends contact form messages.                                                                                                                   |
| `GMAIL_APP_PASSWORD`   | Google [App Password](https://myaccount.google.com/apppasswords) (requires 2-Step Verification).                                                                  |
| `NEXT_PUBLIC_SITE_URL` | Public origin (e.g. `https://example.com`) used for canonical URLs, the sitemap and social previews. Falls back to the Vercel production URL, then `http://localhost:3000`. |

If `GMAIL_USER` or `GMAIL_APP_PASSWORD` is missing, the contact form returns the `failed` status. Never commit `.env`.

## Project structure

```
app/[lang]/          Locale pages (home, experience, projects, layout, error)
app/actions.ts       Server action for the contact form
app/global-*.tsx     Global 404 and error pages
app/sitemap.ts       Sitemap (robots.ts sits beside it)
components/          Shared components
components/sections/ Home page sections (server components)
components/ui/       shadcn/ui components and shared Tailwind classes
content/             Content: site.ts, seo.ts, i18n.ts, status.ts, dictionaries/{en,vi,ja}.ts
lib/                 Locale helper, contact form limits, skill filter URL, `cn` re-export for shadcn/ui
public/projects/     Project screenshots
public/icons/        Technology icons
proxy.ts             Locale redirect
```

## Editing content

- Every displayed string must exist in all three languages (en, vi, ja). Content data lives in `content/site.ts`; UI strings live in `content/dictionaries/`, except those of the 404 and error pages, which are in `content/status.ts`.
- A new key in `Dictionary` (defined in `en.ts`) must also be added to `vi.ts` and `ja.ts`.
- Put project images in `public/projects/` and import them in `content/site.ts` for the `image` field.
- To add a locale: edit `content/i18n.ts` and `content/dictionaries/index.ts`, create `content/dictionaries/<locale>.ts`, add its name and icon in `components/language-menu.tsx`, add its Open Graph locale to `ogLocales` in `content/seo.ts`, translate `content/status.ts` and every `Text` value in `content/site.ts`, and add it to the `matcher` in `proxy.ts`.

## Deployment

Deployed on [Vercel](https://vercel.com). Set the environment variables above in the project settings.

## Code review

Code is reviewed with CodeRabbit. Before opening a PR, run `coderabbit review --base main` on the feature branch. Review rules live in `.coderabbit.yaml`.
