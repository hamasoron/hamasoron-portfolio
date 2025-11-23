'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { ArrowLeft, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { SiCisco } from 'react-icons/si';

export default function NetworkCertificationsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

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
              <SiCisco className="w-16 h-16 text-blue-500" />
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Network Certifications
            </h1>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 to-cyan-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              ネットワーク関連の認定資格
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-blue-500/50 hover:border-blue-400 transition-all"
          >
            <div className="flex items-start space-x-4">
              <div className="p-4 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">
                  CCNA (Cisco Certified Network Associate)
                </h3>
                <p className="text-gray-300 mb-4">
                  ネットワークの基礎、IPコネクティビティ、IPサービス、セキュリティの基礎、自動化とプログラマビリティなど、
                  ネットワーク技術に関する幅広い知識とスキルを証明する資格です。
                </p>
                <div className="flex items-center space-x-3 mb-6">
                  <span className="px-4 py-2 bg-blue-500 text-white text-sm font-bold rounded-full">
                    Associate
                  </span>
                  <span className="text-gray-400 text-sm">Cisco Systems</span>
                </div>
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <h4 className="text-lg font-semibold text-white mb-3">主な知識領域</h4>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">▸</span>
                      <span>ネットワークの基礎（スイッチング、ルーティング、ワイヤレス）</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">▸</span>
                      <span>IPコネクティビティとIPサービス</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">▸</span>
                      <span>セキュリティの基礎</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">▸</span>
                      <span>自動化とプログラマビリティ</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-4">CCNAについて</h2>
            <p className="text-gray-300 mb-4">
              CCNA（Cisco Certified Network Associate）は、Cisco Systemsが提供するネットワークエンジニア向けの認定資格です。
              ネットワークの基礎からセキュリティ、自動化まで幅広い知識を証明し、クラウド環境においても重要なネットワーク設計能力の基盤となっています。
            </p>
            <a
              href="https://www.cisco.com/c/ja_jp/training-events/training-certifications/certifications/associate/ccna.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-blue-400 hover:text-blue-300 transition-colors"
            >
              CCNAについて詳しく見る
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

