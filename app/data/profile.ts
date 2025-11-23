import { ProfileData } from '../types';

export const profileData: ProfileData = {
  name: "インフラエンジニア",
  title: "クラウドエンジニア / SRE",
  summary: `インフラエンジニアとして、オンプレからAWSクラウドへの移行プロジェクト、および新規クラウド基盤の設計・構築・運用改善を一貫して主導しました。
技術選定からアーキテクチャ設計、運用標準化まで幅広く対応可能です。
今後はこれまでの経験を活かし、クラウドエンジニア兼SREとして知識を深め、将来的にはマルチクラウド環境(AWS/Google Cloud)におけるテックリードとして活躍することを目指しています。`,
  
  skills: [
    {
      category: "クラウド",
      items: [
        { name: "AWS", level: 85, icon: "SiAws" },
        { name: "GCP", level: 40, icon: "SiGooglecloud" }
      ],
      icon: "cloud"
    },
    {
      category: "IaC",
      items: [
        { name: "Terraform", level: 80, icon: "SiTerraform" },
        { name: "AWS CDK", level: 50, icon: "SiAws" }
      ],
      icon: "code"
    },
    {
      category: "CI/CD",
      items: [
        { name: "GitHub Actions", level: 85, icon: "SiGithubactions" },
        { name: "GitLab CI", level: 45, icon: "SiGitlab" },
        { name: "ArgoCD", level: 40, icon: "SiArgo" }
      ],
      icon: "workflow"
    },
    {
      category: "監視",
      items: [
        { name: "Datadog", level: 45, icon: "SiDatadog" },
        { name: "Grafana", level: 40, icon: "SiGrafana" },
        { name: "Prometheus", level: 40, icon: "SiPrometheus" }
      ],
      icon: "monitor"
    },
    {
      category: "プログラミング",
      items: [
        { name: "Python", level: 80, icon: "SiPython" },
        { name: "Go", level: 60, icon: "SiGo" },
        { name: "TypeScript", level: 75, icon: "SiTypescript" },
        { name: "JavaScript", level: 80, icon: "SiJavascript" }
      ],
      icon: "terminal"
    }
  ],

  certifications: [
    {
      name: "AWS Certified Solutions Architect - Associate",
      category: "AWS",
      provider: "Amazon Web Services"
    },
    {
      name: "AWS Certified SysOps Administrator - Associate",
      category: "AWS",
      provider: "Amazon Web Services"
    },
    {
      name: "AWS Certified Developer - Associate",
      category: "AWS",
      provider: "Amazon Web Services"
    },
    {
      name: "AWS Certified Data Engineer - Associate",
      category: "AWS",
      provider: "Amazon Web Services"
    },
    {
      name: "AWS Certified Cloud Practitioner",
      category: "AWS",
      provider: "Amazon Web Services"
    },
    {
      name: "LinuC Level3",
      category: "Linux"
    },
    {
      name: "LinuC Level2",
      category: "Linux"
    },
    {
      name: "LinuC Level1",
      category: "Linux"
    },
    {
      name: "CCNA",
      category: "Network",
      provider: "Cisco"
    },
    {
      name: "情報セキュリティマネジメント",
      category: "IPA"
    },
    {
      name: "ITパスポート",
      category: "IPA"
    },
    {
      name: "VBA Standard",
      category: "Programming",
      provider: "Odyssey Communications"
    },
    {
      name: "VBA Basic",
      category: "Programming"
    }
  ],

  experience: [
    {
      company: "プロジェクト1",
      period: "2023年10月 ～ 現在",
      position: "クラウドエンジニア / SRE",
      description: "WebアプリのAWS移行支援【AWS/Terraform/GitHub Actions/Python】",
      projects: [
        {
          id: "project1",
          title: "WebアプリのAWS移行支援",
          period: "2023年10月 ～ 現在",
          role: "クラウドエンジニア / SRE",
          description: "WebアプリのオンプレからAWSクラウドへ移行および新規クラウド基盤を構築するプロジェクトにクラウドエンジニア/SREとして参画。AWSインフラ基盤の設計・構築からIaC・CI/CD環境整備、運用改善・自動化まで一連の工程を担当し、システムの可用性と運用効率の向上に貢献。",
          responsibilities: [
            "VPC・サブネットのCIDR設計(/20採用で将来的な拡張性を確保)",
            "ECS(Fargate)によるコンテナ基盤構築",
            "RDS(MariaDB)によるデータベース環境構築",
            "ALB + ACMによる負荷分散とSSL/TLS通信の実現",
            "Terraformによるインフラのコード化とモジュール化",
            "GitHub Actionsによる自動ビルド・テスト・デプロイパイプラインの構築",
            "Secrets ManagerのカスタムLambda(Python)による認証情報の自動ローテーション実装",
            "CloudFormation StackSetsによるGuardDutyの全リージョン有効化",
            "CloudWatchアラームとダッシュボードによるメトリクス可視化"
          ],
          achievements: [
            "Terraformにより構築作業の約60%を自動化",
            "GitHub Actionsでビルド/テスト/デプロイを週1~2時間短縮",
            "CloudWatchの整備でインシデントの初動対応を5〜10分短縮"
          ],
          tags: ["AWS", "Terraform", "GitHub Actions", "ECS", "Fargate", "RDS", "Python", "Lambda", "CloudWatch"]
        }
      ]
    },
    {
      company: "プロジェクト2",
      period: "2022年8月 ～ 2023年9月",
      position: "クラウドエンジニア / サーバーエンジニア",
      description: "オンプレサーバのAWS移行・標準化【AWS/Linux】",
      projects: [
        {
          id: "project2",
          title: "オンプレサーバのAWS移行・標準化",
          period: "2022年8月 ～ 2023年9月",
          role: "クラウドエンジニア / サーバーエンジニア",
          description: "EOLを迎えるCentOSサーバ群をAmazon Linux 2023環境で再構築するプロジェクトに、クラウドエンジニア/サーバーエンジニアとして参画。AWSインフラ基盤および各種業務サーバーの設計・構築・標準化を担当し、シームレスかつ再現性の高い移行を実現。",
          responsibilities: [
            "CloudFormationテンプレートによる柔軟なVPC設計(サブネット数を自動調整)",
            "AWS Backupによる自動バックアップと世代管理の実装",
            "Site-to-Site VPN接続によるハイブリッドクラウド構築",
            "AWS Budgetsによるコスト管理とSlack通知の実装",
            "ベースサーバー(Default EC2)の設計とAMI化による標準化",
            "社内ポータル、Proxy、WordPress、Zabbix、Splunk、DNS等10台の構築",
            "シェルスクリプトによる構築自動化と再現性の確保"
          ],
          achievements: [
            "CloudFormationにより構築作業の約30%を自動化",
            "Default EC2(AMI)の活用で業務サーバの構築時間を約50%削減",
            "Proxyサーバー障害時に標準AMIの活用で復旧時間を約50%短縮",
            "障害復旧手順の自動化・マニュアル化で品質向上"
          ],
          tags: ["AWS", "CloudFormation", "EC2", "Linux", "Backup", "VPN", "Zabbix", "Bash"]
        }
      ]
    },
    {
      company: "プロジェクト3",
      period: "2022年4月 ～ 2022年7月",
      position: "ネットワークエンジニア",
      description: "ネットワーク拠点拡大に伴う構築作業【Cisco/BUFFALO】",
      projects: [
        {
          id: "project3",
          title: "ネットワーク拠点拡大に伴う構築作業",
          period: "2022年4月 ～ 2022年7月",
          role: "ネットワークエンジニア",
          description: "他社子会社の受け入れに伴い、自社のネットワーク拠点を拡大するプロジェクトに参画。ネットワーク機器の設計・構築・設置・疎通確認までを一貫して担当し、マルチベンダー環境での安定稼働と現地作業の効率化を実現。",
          responsibilities: [
            "Cisco Catalyst(9300L×4、9200L×10、2960s×1)の設計・構築",
            "BUFFALO(BS-GS2008×3、WAPM-1266R×6)の設計・構築",
            "CLIテンプレートによる設定の標準化と効率化",
            "機器のラックマウント、配線、設置作業",
            "DHCP動作・RDS接続の現地確認",
            "ネットワーク構成図、結線図、ラック・ポート収容表の整備"
          ],
          achievements: [
            "複数ベンダー混在環境で通信トラブルゼロの安定稼働を実現",
            "現地作業を短時間で完遂し、スムーズな切替・納品に成功",
            "プロジェクト全体の品質とスピードが評価され、社長賞を受賞"
          ],
          tags: ["Cisco", "Network", "VLAN", "Documentation"]
        }
      ]
    },
    {
      company: "プロジェクト4",
      period: "2021年4月 ～ 2022年3月",
      position: "システム運用エンジニア",
      description: "データセンターでのシステム運用監視業務【Zabbix/Linux】",
      projects: [
        {
          id: "project4",
          title: "データセンターでのシステム運用監視業務",
          period: "2021年4月 ～ 2022年3月",
          role: "システム運用エンジニア",
          description: "大手データセンターにて、24時間365日のシステム運用監視を担当。Zabbixによるサーバー・ネットワーク機器の監視や定型作業を通じて、インフラの安定稼働と迅速な障害対応に貢献。",
          responsibilities: [
            "Zabbixを用いたサーバー・ネットワーク機器の死活監視・リソース監視",
            "アラート発生時の一次対応(ログ調査、影響範囲特定、復旧作業補助)",
            "サーバーの再起動、LEDランプチェック、テープ交換などの定型作業",
            "運用フローの見直しと監視項目の調整",
            "アラート対応パターンのフローチャート化",
            "新人向けマニュアルとテンプレートの作成"
          ],
          achievements: [
            "アラート対応フローの明確化により平均初動対応時間を20%短縮",
            "改善提案が評価され、ナレッジ展開メンバーに選任",
            "引き継ぎ精度と教育効率を向上させ、新人の即戦力化を促進"
          ],
          tags: ["Zabbix", "Linux", "Monitoring", "Operations", "Documentation"]
        }
      ]
    }
  ]
};

