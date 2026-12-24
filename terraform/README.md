# Terraform — Selfinder's server

Manages the production server that `.github/workflows/deploy-backend.yml`
and `deploy-frontend.yml` deploy to: a **Hetzner Cloud CX23** in
Falkenstein (`fsn1`), server id `182474259`, IPv4 `167.233.196.161`,
Ubuntu 24.04. It was created by hand in the Hetzner Console and is
adopted into state with an `import` block — Terraform describes the
server, it didn't provision it.

Provider: [`hetznercloud/hcloud`](https://registry.terraform.io/providers/hetznercloud/hcloud/latest)
(official, first-party).

The server is shared with two other projects: Amber (the family app —
its API, WebSocket server, TURN server, MongoDB, MinIO and Redis, all in
Docker under `/home/ubuntu/amber/infra`) and a static client site
(estelle-jozwicki.com). Selfinder's own pieces: the backend container,
the static frontend, the monitoring stack (`monitoring/`) and the nightly
database backup (`docs/backup-strategy.md`).

## State: remote, in Terraform Cloud

State is **not local**. `providers.tf` declares a `cloud` block
(organization `amber_composition`, workspace `selfinder`) — your laptop
and CI read and write the same state through Terraform Cloud's free tier.
This was a real gotcha once (see "History"): never let Terraform state
exist only on one machine once more than one runner applies against the
same infrastructure.

## Setup

1. Create a Hetzner API token: Hetzner Console → the project → Security →
   API tokens → Generate, **Read & Write**.
2. In Terraform Cloud (`amber_composition` org → `selfinder` workspace →
   Variables), add `hcloud_token` as a **Terraform variable**, marked
   **Sensitive**. Runs execute on Terraform Cloud's own runners, so a
   local `export TF_VAR_...` has no effect.
3. `terraform login` (stores a Terraform Cloud token outside the repo),
   then `terraform init`.

GitHub Actions reaches Terraform Cloud through the `TFC_API_TOKEN` repo
secret (a Terraform Cloud token, not a Hetzner one). Plan runs on every
PR touching `terraform/**`; apply runs on merge to `main`, behind the
`production` environment's approval.

## Guards against losing the server

- `prevent_destroy` — Terraform refuses any plan that would destroy it.
- `delete_protection` / `rebuild_protection` — Hetzner itself refuses to
  delete or rebuild it, from the console, the API or Terraform, until
  they're switched off on purpose.
- `ignore_changes = [image, ssh_keys, user_data, public_net]` — create-time-only
  fields. A difference in any of them would make Terraform want to
  *replace* the server, and on an imported server their stored values
  don't always match what was typed at creation. Login keys live in
  `~/.ssh/authorized_keys` on the box, not here. `public_net` isn't
  filled in by an import, and changing it can need the server powered off.

After the import has been applied, `terraform plan` must show **no
changes**. If it ever shows a replacement (`-/+`), stop: fix `main.tf` to
match the real server, never the other way round.

## History

- **2026-08-18 — Hostinger VPS imported.** Terraform first managed a
  Hostinger "KVM 2" VPS (`srv1229561.hstgr.cloud`, id `1229561`) via
  `terraform import`, with the `hostinger/hostinger` provider (pre-1.0).
  **Incident:** the first version kept state purely local
  (`terraform.tfstate`, correctly `.gitignore`'d). CI's apply had no
  record of the local import and planned to *create a second VPS* —
  caught only because Hostinger's API rejected `"KVM 2"` as an invalid
  plan ID. Fixed by moving state to Terraform Cloud.
- **2026-12-23 — moved to Hetzner.** The Hostinger VPS was four times
  larger than what ran on it (2 GB of 8 GB memory used) and renewed at
  about £215/year; the Hetzner CX23 is about £75/year. Everything that
  was still used moved (Selfinder, Amber, the client site, monitoring
  with its history); two unused projects were dropped. The move also
  found both nightly database backups silently broken — Selfinder's had
  never published (no `gh` on the box, then an expired token), Amber's
  hadn't run since August (its cron log path wasn't writable). Both
  work on the new server.
  In Terraform, the Hostinger resource was retired with a `removed`
  block (`destroy = false`): deleting its resource block outright would
  have made the next apply **delete the old server**, which was kept as
  a fallback until its paid term ended (2027-01-27).

## What this does not cover yet

- **Firewall** — rules live in `ufw` on the box (see `nginx/README.md`),
  not in Terraform. `hcloud_firewall` could hold them; Docker publishes
  every container port on `127.0.0.1` only, except Amber's TURN server
  (host network).
- **DNS** — the domains' DNS stays at Hostinger (hPanel), outside
  Terraform.
- **In-instance configuration** (Docker, nginx, certbot, cron) — set up
  by hand during the move; a cloud-init or Ansible step would make the
  server rebuildable from scratch.

See `docs/roadmap.md` → "Production-grade DevOps upgrade" for the wider
plan this fits into.
