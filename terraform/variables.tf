variable "hcloud_token" {
  description = "Hetzner Cloud API token (Read & Write), from Hetzner Console → Security → API tokens. Set as a sensitive Terraform variable in the Terraform Cloud workspace — never commit it."
  type        = string
  sensitive   = true
}

variable "hostinger_api_token" {
  description = "Hostinger API token. Only needed until the `removed` block in main.tf has been applied — then delete this variable here and in Terraform Cloud, and revoke the token in hPanel."
  type        = string
  sensitive   = true
}
