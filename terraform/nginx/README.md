# Server config snapshots — nginx + firewall

These are captured, not managed. Since 2026-12-23 the server is a Hetzner
CX23 (`167.233.196.161`, see `../README.md`); before that it was the
Hostinger VPS `srv1229561.hstgr.cloud`, where these snapshots were first
taken (2026-08-18 and 2026-10-28). The server is shared: one nginx install
and one host-level firewall front Selfinder, Amber (the family app) and a
static client site. Everything in this directory is scoped to Selfinder;
the other sites' configs under `/etc/nginx/sites-available/` are
intentionally not captured here. The nginx files and `ufw` rules were
copied unchanged in the move.

## `selfinder.conf`

Reference copy updated from the live `/etc/nginx/sites-enabled/selfinder`
output supplied on 2026-10-28. The captured file confirms:
Certbot-managed TLS (Let's Encrypt), HTTP→HTTPS redirect on port 80,
static frontend served from `/var/www/selfinder/frontend` (matches
`deploy-frontend.yml`'s rsync target), `/api/` reverse-proxied to
`localhost:3002` (matches the backend container's published port).

The reference config includes recommended HTTPS response headers and a
64 KB `/api/` request-body cap matching Express's JSON parser. These are
proposed local changes; they have **not** been applied to the VPS. Before
applying, back up the live file, merge the directives into its HTTPS
server block and `/api/` location, run `sudo nginx -t`, then reload nginx.
Do not replace the live file wholesale: this is a shared VPS and the
snapshot is not deployment automation.

## Firewall (`ufw`), not yet captured as a file

`sudo ufw status verbose` on 2026-08-18 showed:

```
Default: deny (incoming), allow (outgoing), deny (routed)
22/tcp    ALLOW  Anywhere   (SSH)
80/tcp    ALLOW  Anywhere   (nginx HTTP → redirects to 443)
443/tcp   ALLOW  Anywhere   (nginx HTTPS, all sites incl. Selfinder)
3478/tcp  ALLOW  Anywhere   (Amber's coturn TURN — not Selfinder)
3478/udp  ALLOW  Anywhere   (Amber's coturn TURN — not Selfinder)
5349/tcp  ALLOW  Anywhere   (Amber's coturn TURNS/TLS — not Selfinder)
49152:65535/udp ALLOW Anywhere (Amber's coturn media relay range)
```
(plus IPv6 duplicates of each rule)

**On the Hetzner server (2026-12-23)** the backend container publishes
port 3002 on `127.0.0.1` only (`deploy-backend.yml` runs it with
`-p 127.0.0.1:3002:3002`), so it isn't reachable from outside whatever
`ufw` says. On the Hostinger VPS it had shown up on `0.0.0.0`, which
`ufw`'s default-deny covered — worth knowing, since Docker's own
`iptables` rules are a well-known way around `ufw`.

**Not yet done:** there is no Hetzner Cloud firewall, only this host-level
`ufw`, so the rules live only on the box itself, invisible to Terraform
and to anyone without SSH access. Formalizing them as an `hcloud_firewall`
resource (the provider supports it) or as a checked-in `ufw` rules file is
an open decision — see `../README.md` and `docs/roadmap.md`.
