'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, Mail } from 'lucide-react';
import { SiQiita, SiZenn } from 'react-icons/si';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const contactLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: Github,
      color: 'bg-[#24292e] hover:bg-[#1a1e22]',
      textColor: 'text-white',
    },
    {
      name: 'Qiita',
      url: 'https://qiita.com',
      icon: SiQiita,
      color: 'bg-[#55c500] hover:bg-[#4db300]',
      textColor: 'text-white',
    },
    {
      name: 'Zenn',
      url: 'https://zenn.dev',
      icon: SiZenn,
      color: 'bg-[#3ea8ff] hover:bg-[#2d96eb]',
      textColor: 'text-white',
    },
    {
      name: 'Email',
      url: 'mailto:your-email@example.com',
      icon: Mail,
      color: 'bg-gradient-to-r from-[#c026d3] to-[#db2777] hover:from-[#a21caf] hover:to-[#be185d]',
      textColor: 'text-white',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-gray-800/50">
      <div className="w-full flex flex-col items-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Contact
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-6 rounded-full"></div>
          <p className="text-center text-gray-300 mb-16 max-w-2xl mx-auto text-lg">
            お気軽にご連絡ください。技術的な質問やプロジェクトのご相談をお待ちしております。
          </p>

          <div className="flex flex-wrap justify-center gap-6 mx-auto max-w-[1100px]">
            {contactLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target={link.name !== 'Email' ? '_blank' : undefined}
                  rel={link.name !== 'Email' ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`${link.color} ${link.textColor} rounded-2xl p-10 flex flex-col items-center justify-center gap-4 transition-all hover:scale-110 shadow-xl hover:shadow-2xl w-full sm:w-[240px]`}
                >
                  <Icon className="w-12 h-12" />
                  <span className="text-xl font-bold">{link.name}</span>
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
