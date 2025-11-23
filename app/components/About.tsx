'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';
import { profileData } from '../data/profile';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 bg-gray-900">
      <div className="w-full flex flex-col items-center px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-6xl"
        >
          <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            プロフィール
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-12 rounded-full"></div>

          <div className="w-full max-w-4xl mx-auto">
            {/* キャラクターアイコン */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center mb-8"
            >
              <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-gradient-to-r from-blue-400 via-purple-400 to-pink-400 shadow-2xl">
                <Image
                  src="/profile-icon.png"
                  alt="Profile Icon"
                  width={192}
                  height={192}
                  className="object-cover"
                  priority
                />
              </div>
            </motion.div>

            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-gray-700">
              <div className="text-lg text-gray-300 leading-relaxed text-center space-y-4">
                {profileData.summary.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700"
                >
                  <h3 className="text-xl font-bold mb-4 text-blue-400 text-center">
                    主な成果
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">✓</span>
                      <span>Terraformで構築工数を60%削減</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">✓</span>
                      <span>GitHub Actionsで週1~2時間短縮</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">✓</span>
                      <span>CloudWatchで初動対応を5〜10分短縮</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-2">✓</span>
                      <span>AMI標準化で復旧時間を50%短縮</span>
                    </li>
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-700"
                >
                  <h3 className="text-xl font-bold mb-4 text-purple-400 text-center">
                    主要な領域
                  </h3>
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-purple-400 mr-2">●</span>
                      <span>技術選定とアーキテクチャ設計</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-400 mr-2">●</span>
                      <span>IaC導入による自動化推進</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-400 mr-2">●</span>
                      <span>CI/CDパイプライン構築</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-400 mr-2">●</span>
                      <span>可観測性と運用標準化</span>
                    </li>
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

