terraform {
  required_version = ">= 1.5.0"

  cloud {
    organization = "amber_composition"

    workspaces {
      name = "selfinder"
    }
  }

  required_providers {
    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.72"
    }
  }
}

provider "hcloud" {
  token = var.hcloud_token
}
