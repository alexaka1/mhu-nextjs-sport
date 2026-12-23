# AGENTS.md

## Build & Development Commands

- **Package manager:** `pnpm` (required, npm disabled); it also manages Node.js
- `pnpm dev` - Start dev server | `pnpm build` - Production build
- `pnpm lint` / `pnpm lint:fix` - Oxlint | `pnpm fmt` / `pnpm fmt:fix` - Prettier
- `pnpm db:generate` - Drizzle migrations generation
- `pnpm db:check` - Checks that Better Auth accepts the database schema; run it after updating better-auth

## Code Style

- **TypeScript:** Strict mode, use `@/*` path alias for src imports
- **Imports:** Use `type` keyword for type-only imports (`import type { X }` or `import { type X }`)
- **Unused vars:** Prefix with `_` to ignore (e.g., `_unused`)
- **Formatting:** 2-space indent, single quotes, LF line endings, max 120 chars
- **Tailwind:** Used for styling; Prettier plugin auto-sorts classes

## Database (Drizzle + Turso)

- Always use `.where()` clause with `db.delete()` and `db.update()` - Oxlint enforces this
- Schema files: `auth-schema.ts`, `src/app/db/schema.ts`

## Project Structure

- Next.js App Router with RSC | React 19 | shadcn/ui components in `src/components/ui/`
- `src/components/` is excluded from linting/formatting (shadcn generated code)
- Auth: better-auth | File uploads: UploadThing | Monitoring: Sentry + Axiom

## Cursor Cloud specific instructions

### pnpm and Node.js

pnpm manages both. `devEngines` in `package.json` pins their versions and `pnpm install` downloads them, so do not use nvm,
fnm or Corepack, and do not add `.nvmrc`, `.node-version` or `packageManager`. Vercel takes the function runtime from
`engines.node`, so keep its major version in step with `devEngines.runtime`.

If the VM has no pnpm:

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
export PATH="${PNPM_HOME:-$HOME/.local/share/pnpm}/bin:$PATH"
```

Run Node.js through pnpm (`pnpm exec node`), since a `node` found on `PATH` may be another version.

### Environment variables

Copy `.env.example` to `.env.local` and fill required values (see `src/app/lib/env.ts`). For local DB without Turso cloud, use a file-backed libSQL URL:

```
TURSO_DATABASE_URL=file:local.db
TURSO_AUTH_TOKEN=local-dev-token
```

Set `UPLOADTHING_APP_ID=oeun8dfdch` so `next/image` remote patterns match hardcoded UploadThing assets in the UI.

`drizzle-kit` does not auto-load `.env.local`; source it before migrations:

```bash
set -a && source .env.local && set +a && pnpm db:migrate
```

Next.js dev/build loads `.env.local` automatically.

### Running the app

Single process — no Docker Compose. See standard commands above (`pnpm dev` on port 3000).

After first-time setup: `pnpm db:migrate` (with env sourced), then `pnpm dev`.

### Known local dev caveat

The landing page (`/` and `/2025`) can 500 in **dev** mode due to `next/image` remote host validation, even when `UPLOADTHING_APP_ID` is set correctly. Other routes (`/2025/sportagak`, `/2025/eredmenyek`, `/login`) work and are sufficient to verify the app. Production `pnpm build` + `pnpm start` does not exhibit this issue after a full build.

### Lint / test

- `pnpm lint` — Oxlint (no test suite in repo)
- `pnpm fmt` — Prettier check
- `pnpm build` — full production build verification
