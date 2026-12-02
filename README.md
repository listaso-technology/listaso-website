# Listaso Website

Next.js, TypeScript and Tailwind foundation for the new Listaso website. The
legacy implementation and WordPress widget are archived outside this repository
as read-only references. See `docs/CURRENT_ARCHITECTURE.md` for their location
and the cleanup record.

## Repository guide

- [Documentation index](docs/README.md): every document grouped by purpose.
- [Repository structure](docs/REPOSITORY_STRUCTURE.md): folders, configuration,
  build inputs and generated outputs.
- [Current work and handoff](docs/WORKLOG.md): ownership, status and next steps.

## Requirements

- Node.js `24.22.3` LTS (exact version in `.node-version`)
- pnpm `12.10.1`

## Commands

```bash
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm docs:check
```

## Local preview troubleshooting

`pnpm dev` prints the active preview URL (normally `http://localhost:3000`).
Old preview URLs such as port 3012 only work while a server is running there.
After updating Next.js or reinstalling dependencies, stop the running development
server with Ctrl+C and restart `pnpm dev` before reopening the preview.

If the preview returns HTTP 500 with
`routeModule.ensureInstrumentation is not a function`, first check for a server
still running the previous Next.js version. Stop that project process, move
`.next/dev` outside the repository to preserve its diagnostic logs, and restart
`pnpm dev` with the current installation. Do not move the cache while the server
is running.

## Build and publication

The build is a static export written to `out/`. CI validates pushes and pull
requests to `dev`, `qa` and `main`, then stores a commit-identified static export
artifact with build metadata and SHA-256 checksums (14 days). It does not deploy.
The first server test targets `listaso.net`, using a build produced outside the
server and versioned releases served by Nginx. See
[the publication runbook](docs/deployment/DEPLOY_LISTASO_NET.md) for packaging, checks and
rollback. Cloudflare Pages previews remain a separate existing workflow.
The site intentionally uses `noindex` until routes and content are approved.

Read `AGENTS.md` or `CLAUDE.md` and `docs/PROJECT_MASTER.md` before changing files.
