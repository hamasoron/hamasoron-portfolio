'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from 'framer-motion';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';
import { ArrowLeft, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function IPACertificationsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const ipaCertifications = [
    {
      name: '情報セキュリティマネジメント試験',
      description: '情報セキュリティマネジメントの計画・運用・評価・改善を行う能力を証明',
      level: 'Level 2',
    },
    {
      name: 'ITパスポート試験',
      description: 'ITに関する基礎的な知識を証明する国家試験',
      level: 'Level 1',
    },
    {
      name: 'VBA Standard',
      description: 'Excel VBAによる業務自動化の実践的なスキルを証明',
      level: 'Standard',
    },
    {
      name: 'VBA Basic',
      description: 'Excel VBAの基本的なプログラミングスキルを証明',
      level: 'Basic',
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
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Award className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              IPA & Others
            </h1>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              IPA（情報処理推進機構）試験およびその他の認定資格
            </p>
          </motion.div>

          <div className="space-y-6">
            {ipaCertifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-purple-500/50 hover:border-purple-400 transition-all hover:scale-102"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
                    <p className="text-gray-300 text-sm mb-3">{cert.description}</p>
                    <span className="px-3 py-1 bg-purple-500 text-white text-xs font-bold rounded-full">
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
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
          >
            <h2 className="text-2xl font-bold text-white mb-4">IPA試験について</h2>
            <p className="text-gray-300 mb-4">
              IPA（情報処理推進機構）が実施する国家試験は、IT業界で広く認知されている資格です。
              情報セキュリティマネジメント試験では、組織の情報セキュリティを確保するための知識とスキルを証明しています。
              また、VBA資格は業務効率化のためのプログラミングスキルを示しています。
            </p>
            <a
              href="https://www.ipa.go.jp/shiken/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              IPA試験について詳しく見る
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

