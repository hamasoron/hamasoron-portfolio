# Terraform configuration for Modern Portfolio
# This is a sample configuration for future AWS deployment

terraform {
  required_version = ">= 1.0"

  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }

  # 将来的にS3バックエンドを使用
  # backend "s3" {
  #   bucket         = "portfolio-terraform-state"
  #   key            = "prod/terraform.tfstate"
  #   region         = "ap-northeast-1"
  #   encrypt        = true
  #   dynamodb_table = "terraform-state-lock"
  # }
}

provider "aws" {
  region = var.aws_region

  default_tags {
    tags = {
      Project     = "ModernPortfolio"
      Environment = var.environment
      ManagedBy   = "Terraform"
    }
  }
}

# VPC
# module "vpc" {
#   source = "./modules/vpc"
#   
#   vpc_cidr           = var.vpc_cidr
#   availability_zones = var.availability_zones
#   environment        = var.environment
# }

# ECS Cluster
# module "ecs" {
#   source = "./modules/ecs"
#   
#   cluster_name = "${var.project_name}-${var.environment}"
#   vpc_id       = module.vpc.vpc_id
#   subnet_ids   = module.vpc.private_subnet_ids
#   environment  = var.environment
# }

# Application Load Balancer
# module "alb" {
#   source = "./modules/alb"
#   
#   alb_name    = "${var.project_name}-${var.environment}"
#   vpc_id      = module.vpc.vpc_id
#   subnet_ids  = module.vpc.public_subnet_ids
#   environment = var.environment
# }

# ECR Repository
# resource "aws_ecr_repository" "portfolio" {
#   name                 = "${var.project_name}-${var.environment}"
#   image_tag_mutability = "MUTABLE"
#
#   image_scanning_configuration {
#     scan_on_push = true
#   }
#
#   tags = {
#     Name = "${var.project_name}-${var.environment}"
#   }
# }

# CloudWatch Log Group
# resource "aws_cloudwatch_log_group" "portfolio" {
#   name              = "/ecs/${var.project_name}-${var.environment}"
#   retention_in_days = 30
#
#   tags = {
#     Name = "${var.project_name}-${var.environment}"
#   }
# }

