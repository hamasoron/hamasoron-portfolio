'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { awsDesignPrinciples } from '../data/design-principles';
import {
  ShieldCheck,
  Lock,
  DollarSign,
  TrendingUp,
  Settings,
} from 'lucide-react';

const iconMap: { [key: string]: any } = {
  'shield-check': ShieldCheck,
  lock: Lock,
  'dollar-sign': DollarSign,
  'trending-up': TrendingUp,
  settings: Settings,
};

export default function DesignPrinciples() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="design-principles" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AWS設計における主要な考慮事項
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4"></div>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
            実務経験から得た設計の留意点やアプローチの中で、重要なものを抜粋してご紹介しています
          </p>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {awsDesignPrinciples.map((principle, index) => {
              const Icon = iconMap[principle.icon];
              return (
                <motion.div
                  key={principle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mr-3">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                        {principle.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {principle.description}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {principle.examples.map((example, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-gray-700 dark:text-gray-300 flex items-start"
                      >
                        <span className="text-blue-500 mr-2 mt-0.5 flex-shrink-0">•</span>
                        <span>{example}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700"
          >
            <h3 className="text-2xl font-bold text-center mb-6 text-gray-800 dark:text-gray-100">
              設計の5つの柱
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {awsDesignPrinciples.map((principle) => {
                const Icon = iconMap[principle.icon];
                return (
                  <div
                    key={principle.id}
                    className="flex flex-col items-center text-center p-4 bg-white dark:bg-gray-900 rounded-lg"
                  >
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mb-2">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {principle.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

