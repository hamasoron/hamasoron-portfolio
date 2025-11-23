'use client';

import { motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { useInView } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import CircularProgress from '../../components/CircularProgress';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import * as SimpleIcons from 'react-icons/si';

export default function InfraSkillsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const infraSkills = [
    { name: 'AWS', level: 85, icon: 'SiAws', color: 'text-orange-500' },
    { name: 'GCP', level: 40, icon: 'SiGooglecloud', color: 'text-blue-500' },
    { name: 'Terraform', level: 80, icon: 'SiTerraform', color: 'text-purple-500' },
    { name: 'AWS CDK', level: 50, icon: 'SiAws', color: 'text-orange-500' },
    { name: 'GitHub Actions', level: 85, icon: 'SiGithubactions', color: 'text-blue-500' },
    { name: 'GitLab CI/CD', level: 45, icon: 'SiGitlab', color: 'text-orange-500' },
    { name: 'ArgoCD', level: 40, icon: 'SiArgo', color: 'text-orange-500' },
    { name: 'Datadog', level: 45, icon: 'SiDatadog', color: 'text-purple-500' },
    { name: 'Grafana', level: 40, icon: 'SiGrafana', color: 'text-orange-500' },
    { name: 'Prometheus', level: 40, icon: 'SiPrometheus', color: 'text-red-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <Navigation />
      <main className="min-h-screen flex flex-col justify-center pb-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            戻る
          </Link>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Infrastructure Skills
              </h1>
              <div className="w-24 h-1.5 bg-gradient-to-r from-orange-400 to-red-400 mx-auto mb-6 rounded-full"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                インフラストラクチャー・DevOps・SREにおける技術スタックとスキルレベル
              </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
            {infraSkills.map((skill, index) => {
              const IconComponent = (SimpleIcons as any)[skill.icon];
              return (
                <CircularProgress
                  key={skill.name}
                  label={skill.name}
                  percentage={skill.level}
                  color={skill.color}
                  delay={index * 100}
                  icon={IconComponent}
                />
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-4">概要</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                クラウドインフラストラクチャーとDevOps/SREの領域で、AWSを中心としたインフラ設計・構築・運用を行っています。
                IaCによるインフラ管理、CI/CDパイプラインの構築、監視システムの導入に注力しています。
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">クラウド</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>AWS: VPC設計、ECS/EKS、RDS、Lambda等</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>GCP: 学習中（GKE、Cloud Run等）</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">IaC</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>Terraform: マルチクラウド対応のインフラ管理</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>AWS CDK: TypeScript/Pythonによるインフラ定義</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">CI/CD</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>GitHub Actions: 自動化パイプライン構築</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>ArgoCD: Kubernetes環境のCD</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">監視</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>Datadog/Grafana: メトリクス可視化</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-400 mr-2">▸</span>
                      <span>Prometheus: クラウドネイティブ監視</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

