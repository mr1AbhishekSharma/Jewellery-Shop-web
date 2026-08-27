<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Jewellery-Shop-web

Next.js 16.3.3 (App Router) frontend for the **Jewellery Shop** B2B platform. The backend is a separate Django repo (`Jewellery-Shop`); there is no API client/fetch layer here yet. `.env*` is gitignored — any API URL/secret must come from local env.

## Commands

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint` runs the ESLint CLI directly on flat config `eslint.config.mjs`. `next lint` no longer exists in Next 16 — do not use it.
- No test framework and no `typecheck` script exist. Type-check with `npx tsc --noEmit` (tsconfig already sets `noEmit`).

## Next.js 16 gotchas

Verify against `node_modules/next/dist/docs/` before writing code (the `01-app` getting-started + `01-app/02-guides/upgrading/version-16.md` guides).

- Layouts/pages are typed with generated, global helpers — `LayoutProps<'/route'>`, `PageProps<'/route'>`, `RouteContext<'/route'>` — no imports needed. Type layouts with `LayoutProps<'/route'>`, not hand-written prop types (see `src/app/layout.tsx`). Types regenerate on `next dev`/`build`/`typegen`.
- `middleware.ts` was replaced by the `proxy` convention; `params`/`searchParams`/`cookies()`/`headers()` are async.
- `next-env.d.ts` is generated (gitignored) and wires in `.next/types`; don't edit it.

## Structure & conventions

- All source lives in `src/`; import with the `@/*` → `./src/*` alias.
- Tailwind CSS v4 with no `tailwind.config.*`. Configure the theme via `@theme` in `src/app/globals.css`, which must `@import "tailwindcss"`.
- The app is still a fresh `create-next-app` scaffold: `src/app/page.tsx` is boilerplate with placeholder metadata/title — replace it rather than build around it.
- No CI, no pre-commit config, no lint-staged.

## Git workflow

Mirrors the backend repo (`Jewellery-Shop-api`) conventions exactly.

- Branch flow: `feature/*` → `development` → `main`. Feature branches are cut from `development`, never from `main`.
- Commit convention: `feature(scope): description` on feature branches; `chore:`/`docs:`/`fix:` prefixes for non-feature work. Use the same scope naming as the backend (e.g. `authentication-module`, `project-setup`).
- Work happens on `feature/*` branches (current: `feature/authentication-module`). Merge to `development` via PR, then `development` → `main`.
- Remote is `origin` → `https://github.com/mr1AbhishekSharma/Jewellery-Shop-web.git`.
