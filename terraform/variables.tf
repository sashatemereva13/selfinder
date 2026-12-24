variable "hcloud_token" {
  description = "Hetzner Cloud API token (Read & Write), from Hetzner Console → Security → API tokens. Set as a sensitive Terraform variable in the Terraform Cloud workspace — never commit it."
  type        = string
  sensitive   = true
}

