terraform {
  # 1.7+ for the `removed` block in main.tf.
  required_version = ">= 1.7.0"

  cloud {
    organization = "amber_composition"

    workspaces {
      name = "selfinder"
    }
  }

  required_providers {
    hcloud = {
      source  = "hetznercloud/hcloud"
      version = "~> 1.0"
    }

    # Only still here so Terraform can read the old Hostinger VPS out of
    # state while the `removed` block in main.tf forgets it. Delete after
    # that apply, together with var.hostinger_api_token.
    hostinger = {
      source  = "hostinger/hostinger"
      version = "~> 0.1"
    }
  }
}

provider "hcloud" {
  token = var.hcloud_token
}

provider "hostinger" {
  api_token = var.hostinger_api_token
}
