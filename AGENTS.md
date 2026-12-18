# Project Overview

Andrea Cossio's personal website: one static page, in English, with no database, accounts, or data input. It is
self-hosted behind a Cloudflare Tunnel (see `DEVELOPMENT.md` and
`REFERENCE.md`).

**Stack**
- Framework: Next.js 16 (App Router, Cache Components) + React 19
- Language: TypeScript (strict mode)
- Styling: Tailwind CSS 4, with icons from React Icons. No UI library
- Package manager: `bun`. Do not use `npm`, `yarn`, or `pnpm`

## Workflow

- Run application commands from `frontend/`. After making changes, verify with `bun run lint`, `bun run format`, and
  `bun run typecheck`, all three, every time.
- Do **not** run `bun run build` or `bun run dev`, and do not spin up long-running environments unless asked.
- This Next.js version differs from older training data. Read the relevant guide in
  `frontend/node_modules/next/dist/docs/` before writing Next.js code (see `frontend/AGENTS.md`).
- The CV PDF in `frontend/public/` is built from `curriculum/` with `make cv`. Edit the source, never the PDF.
- Keep `DEVELOPMENT.md`, `REFERENCE.md`, and this file in sync with the change that makes them stale.
- `README.md` is Andrea's GitHub profile page, not project documentation. Change it only when asked.
- Never read or edit `.env` files. Only the `.env.example` files may be changed.

## Conventions

- **Content:** it is all in `src/app/page.tsx`. Never invent facts about Andrea, such as dates, employers, or results: ask.
- **Tone:** informal, plain and modest, about the projects. No selling points, slogans, or clever headlines, and no skill
  or career lists: that is the CV's job.
- **Path alias:** use `@/` for internal imports, mapped to `frontend/src/*`.
- **Colors:** the palette is in `src/app/globals.css`. Use it as `text-(--color-accent)`.
- **Drawings:** inline SVG in `src/components/illustrations.tsx`, decorative and hidden from screen readers. Animations only
  run under `motion-safe:`.
- **Links:** use `NewTabLink`, so they all open in a new tab.
- **Images:** import them from `@/assets/` and render them with `next/image`. Only files that need a fixed address, such as
  the CV, go in `public/`.
- **Server Components:** nothing on the page needs client JavaScript. Add `"use client"` only to a leaf that really does.
- **Current time:** Next refuses an uncached `new Date()` in a static page. Read it in a `"use cache"` component
  with a `cacheLife`.
- **Comments:** describe a component or function in a short doc comment, and explain why when it is not obvious.

## Deployment

- Production never rebuilds: `make promote-prod` retags the tested `main` image digest. Nothing that differs between test
  and production may be baked into the image.
- `deploy/compose.yaml` is shared by test and production; `compose.dev.yaml` is development only. Long-running services in
  `deploy/compose.yaml` set a `mem_limit`, and every service a `dockhand.tags` label.
- `cloudflare-waf.txt` is the route allowlist. Any new route or public file needs an entry, pasted into the dashboard rule.
- The fallback Worker is deployed with wrangler, which owns its route. `offline.html` must stay self-contained.
- This repository is public. Keep server names, internal addresses, and network details out of it.

## Privacy

The site collects no visitor data and sets no cookies, so it has no privacy page or cookie banner. Analytics, a contact
form, or anything else that changes this needs to be raised first.
