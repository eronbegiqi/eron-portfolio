# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # development server at localhost:3000
npm run build    # production build
npm run lint     # ESLint
```

No test suite is configured.

## Architecture

### Page structure

Single-page site. `src/app/(portfolio)/page.tsx` renders all sections sequentially: `Nav → Hero → Work → Services → Clients → About → Contact`. Each section is a standalone component in `src/components/`. The only additional route in that site is `/work/[slug]` for case study detail pages. Both live in the `src/app/(portfolio)/` route group, whose layout mounts the custom cursor and easter eggs.

### Role pages

Pages made for one type of job sit next to that group (`src/app/applied-ai/`, `src/app/product-designer/`, `src/app/design-engineer/`). They share one look from `src/components/role/` (Archivo, the `Logo` (sun and "Works") in header and footer, same menu, buttons and spacing) and each has its own accent colour. Their motion is plain CSS in `src/components/role/motion.css`: sections rise by themselves, add `rise` to a loose element and `lift` to a picture that reacts to hover. They use the normal cursor and are `noindex`. `roleSites` in `next.config.ts` maps a subdomain to each page. Copy must only claim what the project's code can show. When a picture in `public/` changes, give it a new file name: the image cache keeps serving the old one under the same name.

### Games page

`src/app/games/` is the public page for all of Eron's games and apps (`/games`), also with its own look and the normal cursor. `src/data/games.ts` lists what people can sign up to test. Browser games are listed in the page itself. `/api/testers` saves Android signups to one Resend segment, `App testers` (the free plan allows only three segments), and writes what each person picked to the contact property `testing`. It needs a full access `RESEND_API_KEY` and emails every signup.

### Mira games

`/mira` and `/mira/2` show two browser games that live in their own Vercel project (`mira-last-lantern`). `src/lib/mira.ts` fetches the page and adds a `<base>` tag, and a rewrite in `next.config.ts` passes on the pictures, scripts and music. Changes to the games go in that project, not here.

### Project and case study data

`src/data/projects.ts` — the authoritative list powering the Work section grid. Each project has a `slug`, `featured` flag (featured = large card, non-featured = wall), `hasCaseStudy` boolean, and `builtByMe` flag. `thumbnail` paths are checked at build time via `src/lib/image-exists.ts` — `thumbnailExists` is passed as a prop rather than checked client-side.

`src/data/case-studies.ts` — detailed data for case study pages at `/work/[slug]`. Slugs must match `projects.ts`. Each case study has typed `phases`, `gallery` (items typed as `"wide"`, `"pair"`, or `"mobile"`), and per-project theming (`from`, `to`, `accent`, `gridColor`) for the hero gradient. `[TODO]` markers in data fields are placeholders the client hasn't provided yet. A case study is public only when its project has `hasCaseStudy: true`. Set it once no `[TODO]` is left; until then `/work/[slug]` redirects to `/#work`.

### Contact panel

The contact section opens via the `?contact=open` search param. `ContactSearchParamsBridge` (wrapped in `<Suspense>` on the home page) reads this param and signals `Contact` to open. This avoids blocking the page render on `useSearchParams`.

### UI components

`@base-ui/react` for accessible primitives. shadcn/ui components in `src/components/ui/` (configured via `components.json` at the repo root). `src/lib/utils.ts` exports `cn()` (clsx + tailwind-merge).

### Fonts and motion

Three font variables: `--font-geist-sans` (body), `--font-geist-mono`, `--font-dm-serif` (display/italic accents). Framer Motion for animations. `CustomCursor` and `EasterEggs` are client components mounted in the `(portfolio)` layout only.
