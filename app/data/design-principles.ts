export interface DesignPrinciple {
  id: string;
  title: string;
  description: string;
  examples: string[];
  icon: string;
}

export const awsDesignPrinciples: DesignPrinciple[] = [
  {
    id: "availability",
    title: "可用性・信頼性",
    description: "Availability & Reliability",
    examples: [
      "Aurora: 自動バックアップ設定で、ポイントインタイムリカバリーを有効化",
      "ALB: 定期的なヘルスチェックで異常なターゲット(コンテナ)を自動的に除外"
    ],
    icon: "shield-check"
  },
  {
    id: "security",
    title: "セキュリティ",
    description: "Security",
    examples: [
      "VPC: 役割ごとにサブネット(Public/Protected/Private Subnet)を分離",
      "Security Group: 必要最小限のインバウンドルールのみ設定",
      "Secrets Manager: 機密情報のハードコードを避け、一元管理かつ動的取得",
      "Session Manager: ECS execを活用し、コンテナにSSH不要でログイン",
      "GuardDuty: CloudFormation StackSetsを活用し全リージョンで有効化",
      "Lambda: Secrets Managerの自動ローテーションをカスタムLambdaで実装"
    ],
    icon: "lock"
  },
  {
    id: "cost",
    title: "コスト最適化",
    description: "Cost Optimization",
    examples: [
      "VPC Endpoint: 通信経路を柔軟にすることでデータ転送コストを削減",
      "Route 53: エイリアスレコードを活用しDNSクエリのコストを無料化",
      "ACM: パブリック証明書を発行することで、HTTPS通信を無料で実現"
    ],
    icon: "dollar-sign"
  },
  {
    id: "scalability",
    title: "拡張性・柔軟性",
    description: "Scalability & Flexibility",
    examples: [
      "Application Auto Scaling: FargateやAuroraの水平スケーリングを実現",
      "VPC: VPC (10.0.0.0/19)と各AZ (/24)で最大32個のサブネットに拡張可能"
    ],
    icon: "trending-up"
  },
  {
    id: "operations",
    title: "運用保守性",
    description: "Operational Excellence",
    examples: [
      "Budgets: SNS + Q Developer + Slackでコスト管理を自動化",
      "IaC: Terraformによるコード化で管理負荷と人為ミスの削減",
      "CI/CD: GitHub Actionsでアプリの変更を迅速かつ安全に適用",
      "命名規則: リソースのシステム名・環境名を標準化することで視認性の向上"
    ],
    icon: "settings"
  }
];

