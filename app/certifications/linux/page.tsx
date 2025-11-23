'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { ArrowLeft, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { SiLinux } from 'react-icons/si';

export default function LinuxCertificationsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const linuxCertifications = [
    {
      name: 'LinuC Level3',
      level: 'Level 3',
      description: 'Linuxシステムの高度な設計・構築・運用管理能力を証明',
    },
    {
      name: 'LinuC Level2',
      level: 'Level 2',
      description: 'Linuxシステムの設計・構築・運用管理に関する知識を証明',
    },
    {
      name: 'LinuC Level1',
      level: 'Level 1',
      description: 'Linuxシステムの基本的な操作とシステム管理能力を証明',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900">
      <Navigation />
      <main className="pt-32 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/#certifications"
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
            <div className="flex items-center justify-center mb-4">
              <SiLinux className="w-16 h-16 text-green-500" />
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              Linux Certifications
            </h1>
            <div className="w-24 h-1.5 bg-gradient-to-r from-green-400 to-emerald-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              LinuC（Linux技術者認定試験） - Level3まで取得
            </p>
          </motion.div>

          <div className="space-y-6">
            {linuxCertifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-green-500/50 hover:border-green-400 transition-all hover:scale-102"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
                    <p className="text-gray-300 text-sm mb-3">{cert.description}</p>
                    <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                      {cert.level}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-4">LinuCについて</h2>
            <p className="text-gray-300 mb-4">
              LinuCは、クラウド時代のITエンジニアに必要なLinuxシステムの構築・運用スキルを証明する認定資格です。
              Level3まで取得しており、Linuxシステムの高度な設計・構築から運用管理まで幅広い実務能力を保有しています。
            </p>
            <a
              href="https://linuc.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-green-400 hover:text-green-300 transition-colors"
            >
              LinuCについて詳しく見る
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

