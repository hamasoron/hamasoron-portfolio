# Infrastructure as Code

このディレクトリには、ポートフォリオサイトをAWSにデプロイするためのTerraformコードを含みます。

## 📋 概要

将来的に以下のAWSリソースをTerraformで管理する予定です：

- **VPC** - ネットワーク基盤
- **ECS Fargate** - コンテナオーケストレーション
- **ALB** - ロードバランサー
- **ECR** - Dockerイメージレジストリ
- **Route 53** - DNSレコード管理
- **ACM** - SSL/TLS証明書
- **CloudWatch** - ログとメトリクス
- **IAM** - アクセス権限管理

## 🚀 使い方（予定）

### 前提条件

- Terraform 1.0以上
- AWS CLI設定済み
- 適切なIAM権限

### デプロイ手順

```bash
# Terraformディレクトリに移動
cd infrastructure/terraform

# 初期化
terraform init

# プランの確認
terraform plan

# デプロイ
terraform apply
```

## 📁 ディレクトリ構造（予定）

```
infrastructure/
├── terraform/
│   ├── environments/
│   │   ├── dev/
│   │   ├── stg/
│   │   └── prod/
│   ├── modules/
│   │   ├── vpc/
│   │   ├── ecs/
│   │   ├── alb/
│   │   ├── ecr/
│   │   └── cloudwatch/
│   ├── main.tf
│   ├── variables.tf
│   ├── outputs.tf
│   └── versions.tf
└── README.md
```

## 🔧 今後の実装予定

1. **Phase 1**: VPCとネットワーク基盤
2. **Phase 2**: ECS FargateとALB
3. **Phase 3**: CI/CD統合（GitHub Actions）
4. **Phase 4**: 監視とアラート（CloudWatch）
5. **Phase 5**: マルチ環境対応（dev/stg/prod）

このファイルは実装が進むにつれて更新されます。

