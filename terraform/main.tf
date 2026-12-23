# Selfinder's production server: a Hetzner Cloud CX23 in Falkenstein
# (moved from the Hostinger VPS on 2026-12-23 — see README.md, "History").
#
# Like the Hostinger VPS before it, this server was created by hand and is
# adopted into state with an import block, not provisioned by Terraform.
# The goal is a truthful description of what's running: `terraform plan`
# should show nothing to change once the import has been applied.

import {
  to = hcloud_server.selfinder
  id = "182474259"
}

resource "hcloud_server" "selfinder" {
  name        = "ubuntu-4gb-fsn1-2"
  server_type = "cx23"
  image       = "ubuntu-24.04"
  location    = "fsn1"

  # Hetzner-side guard: the server can't be deleted or rebuilt (from the
  # console, the API or Terraform) until these are switched off on purpose.
  delete_protection  = true
  rebuild_protection = true

  lifecycle {
    # Terraform-side guard, the same as the Hostinger resource had.
    prevent_destroy = true

    # Create-time-only fields. Changing any of them would make Terraform
    # want to *replace* the server, and on an imported server their stored
    # values don't always match what was typed at creation — so they're
    # never compared. Keys for logging in live in ~/.ssh/authorized_keys
    # on the box, not here. public_net (the public IPv4/IPv6) isn't
    # filled in by an import, and applying a change to it can need the
    # server powered off to reassign its IP — so it's never compared
    # either; both addresses are attached and stay as they are.
    ignore_changes = [image, ssh_keys, user_data, public_net]
  }
}

# The old Hostinger VPS (id 1229561). `removed` makes Terraform forget it
# WITHOUT destroying it: just deleting its resource block would have made
# the next apply delete the server. It stays as a fallback until its paid
# term ends on 2027-01-27. Once this has been applied, this block, the
# hostinger provider and the hostinger_api_token variable can all go.
removed {
  from = hostinger_vps.selfinder

  lifecycle {
    destroy = false
  }
}

output "server_id" {
  value = hcloud_server.selfinder.id
}

output "ipv4_address" {
  value = hcloud_server.selfinder.ipv4_address
}

output "ipv6_address" {
  value = hcloud_server.selfinder.ipv6_address
}

output "status" {
  value = hcloud_server.selfinder.status
}
