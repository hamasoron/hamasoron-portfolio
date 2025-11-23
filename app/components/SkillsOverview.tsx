'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { Code, Server, Cloud } from 'lucide-react';

export default function SkillsOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Frontend',
      description: 'TypeScript / JavaScript / React / Next.js',
      icon: Code,
      href: '/skills/frontend',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      borderColor: 'border-blue-500/50 hover:border-blue-400',
    },
    {
      title: 'Backend',
      description: 'Python / Go / TypeScript / API開発',
      icon: Server,
      href: '/skills/backend',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      borderColor: 'border-purple-500/50 hover:border-purple-400',
    },
    {
      title: 'Infrastructure',
      description: 'AWS / GCP / Terraform / CI/CD / 監視',
      icon: Cloud,
      href: '/skills/infra',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-500/10 to-red-500/10',
      borderColor: 'border-orange-500/50 hover:border-orange-400',
    },
  ];

  return (
    <section id="skills" className="py-24 bg-gray-800/50">
      <div className="w-full flex flex-col items-center px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-6xl"
        >
          <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Tech Stack
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-center text-gray-300 mb-16 text-lg max-w-2xl mx-auto">
            フロントエンド、バックエンド、インフラの各分野における技術スタックをご覧ください
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <Link href={category.href}>
                    <div
                      className={`group relative bg-gradient-to-br ${category.bgGradient} backdrop-blur-sm rounded-3xl p-8 border-2 ${category.borderColor} transition-all hover:scale-105 cursor-pointer h-full flex flex-col items-center text-center`}
                    >
                      {/* Icon */}
                      <div
                        className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-10 h-10 text-white" />
                      </div>

                      {/* Title */}
                      <h3 className="text-2xl font-bold text-white mb-4">
                        {category.title}
                      </h3>

                      {/* Description */}
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {category.description}
                      </p>

                      {/* Arrow indicator */}
                      <div className="mt-6 text-gray-400 group-hover:text-white transition-colors">
                        詳細を見る →
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

