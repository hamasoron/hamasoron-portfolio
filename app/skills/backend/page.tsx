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

export default function BackendSkillsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  const backendSkills = [
    { name: 'Python', level: 80, icon: 'SiPython' },
    { name: 'Go', level: 60, icon: 'SiGo' },
    { name: 'TypeScript', level: 75, icon: 'SiTypescript' },
    { name: 'FastAPI', level: 70, icon: 'SiFastapi' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <Navigation />
      <main className="min-h-screen flex flex-col justify-center pb-16 px-4">
        <div className="max-w-5xl mx-auto">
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
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Backend Skills
              </h1>
              <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-6 rounded-full"></div>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                バックエンド開発における技術スタックとスキルレベル
              </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {backendSkills.map((skill, index) => {
              const IconComponent = (SimpleIcons as any)[skill.icon];
              return (
                <CircularProgress
                  key={skill.name}
                  label={skill.name}
                  percentage={skill.level}
                  color="text-purple-500"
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
                バックエンド開発では、Python、Go、TypeScriptを使用したAPI開発に取り組んでいます。
                特にクラウドネイティブなアーキテクチャとマイクロサービス設計を意識しています。
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">▸</span>
                  <span>Python: FastAPIを使用した高速API開発</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">▸</span>
                  <span>Go: 高パフォーマンスなサービス構築</span>
                </li>
                <li className="flex items-start">
                  <span className="text-purple-400 mr-2">▸</span>
                  <span>TypeScript: Node.jsによるサーバーサイド開発</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

