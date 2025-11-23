'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { profileData } from '../data/profile';

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="certifications" className="py-24 bg-gray-900/50">
      <div className="w-full flex flex-col items-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-16 rounded-full"></div>

          <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm rounded-3xl p-8 border border-gray-700/50 shadow-2xl max-w-[900px] mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {profileData.certifications.map((cert, index) => (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`p-5 rounded-xl border-2 transition-all hover:scale-105 hover:shadow-lg w-full sm:w-[260px] flex flex-col items-center text-center ${
                    cert.category === 'AWS'
                      ? 'border-orange-500/50 bg-gradient-to-br from-orange-500/10 to-orange-600/5 hover:border-orange-400 hover:shadow-orange-500/20'
                      : cert.category === 'Linux'
                      ? 'border-green-500/50 bg-gradient-to-br from-green-500/10 to-green-600/5 hover:border-green-400 hover:shadow-green-500/20'
                      : cert.category === 'Network'
                      ? 'border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-blue-600/5 hover:border-blue-400 hover:shadow-blue-500/20'
                      : 'border-gray-500/50 bg-gradient-to-br from-gray-500/10 to-gray-600/5 hover:border-gray-400 hover:shadow-gray-500/20'
                  }`}
                >
                  <p className="font-semibold text-sm text-white mb-2">
                    {cert.name}
                  </p>
                  {cert.provider && (
                    <p className="text-xs text-gray-400 mb-2">
                      {cert.provider}
                    </p>
                  )}
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded ${
                      cert.category === 'AWS'
                        ? 'bg-orange-500 text-white'
                        : cert.category === 'Linux'
                        ? 'bg-green-500 text-white'
                        : cert.category === 'Network'
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-500 text-white'
                    }`}
                  >
                    {cert.category}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

