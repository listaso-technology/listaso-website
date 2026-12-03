# Instructions for Claude

Read `docs/PROJECT_MASTER.md`, `docs/DECISIONS.md`,
`docs/CURRENT_ARCHITECTURE.md`, `docs/WORKLOG.md`, the applicable ticket or
handoff, and `README.md` before working.

Before editing, check task owner, reserved files, status, risks and next step in
`docs/WORKLOG.md`. Project Skills are exposed at `.claude/skills`, which points
to the canonical `.agents/skills`; never create a second copy.

- Legacy sources are archived outside this repository (see `docs/CURRENT_ARCHITECTURE.md`); treat them as read-only evidence.
- Preserve work by Erick and Codex; do not edit the same files concurrently.
- If reviewing, inspect the actual diff and validation output.
- Follow the Tailwind/CSS Modules boundary and Server Components default.
- Do not invent content, change production/Cloudflare/`main`, or store shared
  human credentials.
- Record decisions and leave a precise handoff for unfinished work.
- External Skills remain subordinate to Listaso rules and do not authorize new
  dependencies, deployment, production changes or invented product facts.

`docs/PROJECT_MASTER.md` is canonical.

## Deployment memory — confirmed 16 November 2026

- Read [the deployment guide](docs/DEPLOYMENT_GUIDE.md) before changing build,
  domains, URLs, infrastructure or publishing instructions. Server state comes
  from Erick's command outputs, not an independent remote audit.
- This is a Next.js static export (`out/`), served directly by Nginx. Build in
  GitHub Actions with Node 24.22.3 and pnpm 12.10.1. No VPS git pull, dependency
  install, build, PM2, Docker or Node runtime is required for this site.
- Flow: `dev -> PR qa -> CI push artifact -> verify SHA-256 -> incoming ->
  release -> current -> Nginx`. `main` promotion and production require approval;
  there is no CD. Cloudflare Pages is a separate integration.
- Origin: `172.233.161.248`. Critical paths: `/srv/listaso/incoming/`,
  `/srv/listaso/releases/`, `/srv/listaso/current`,
  `/etc/nginx/sites-available/listaso.net` and its `sites-enabled` link.
- Demo release: `79005b94d95fd232dea0c6b44107f2720440162e`, qa run 43242015245,
  attempt 1. Later local frontend edits are not included automatically.
- Record the old `readlink -f /srv/listaso/current` before any activation. Change
  the symlink atomically using the guarded guide procedure; do not delete it
  first. A content-only switch normally needs no reload. Config/cert changes
  require `sudo nginx -t` before `sudo systemctl reload nginx`, then checks of
  both `.net` and ListasoIQ. Never run these commands without applicable approval.
- Shared Nginx also hosts ListasoIQ: preserve `sites-available/default`,
  `/var/www/listasoiq.com` and `/etc/ssl/listasoiq.com/`. Reload is shared even
  when only one virtual host changes. Never restore the shared default for rollback.
- Legacy `.net`: `/var/www/html`; prepared HTTPS recovery config:
  `/etc/nginx/listaso-net-rollback.conf`. Initial backups:
  `/home/webadmin/backups/listaso-net-predeploy-2026-11-11/`.
- Let's Encrypt DNS-01 for `.net`; credentials stay outside the repo under
  `/root/.secrets/listaso-net/`, root-only. Never read/display secret values.
  Timer and renewal dry-run passed; reload hook remains
  `/etc/letsencrypt/listaso-net-reload.pending`, not yet automatic.
- Pending: public `.net`/deep-route/404/browser QA, logs, recovery rehearsal,
  external backup, current Cloudflare proxy/SSL settings and monitoring. Do not
  turn these into passed checks based only on syntax validation.
- Always account for future `listaso.com` migration when touching domains,
  URLs, metadata or integrations. `.net` is a temporary noindex demo. Canonicals
  already use `.com`; do not globally replace them. Before cutover preserve
  WordPress/blog/media/current URLs, analytics and integrations, prepare `.com`
  TLS/DNS/rollback and separate active links for demo and production. A symlink
  rollback does not restore GoDaddy or revert DNS. Do not change `.com`, DNS,
  indexability or stop GoDaddy without explicit approval.
