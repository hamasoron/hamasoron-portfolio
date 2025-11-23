'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { Award, Book, Globe, Shield, Code, ChevronLeft, ChevronRight } from 'lucide-react';

const certificationCategories = [
  { name: 'AWS', icon: Award, description: 'Solutions Architect, SysOps, Developer...', link: '/certifications/aws', gradient: 'from-orange-400 via-red-400 to-yellow-400', borderColor: 'border-orange-500/50 hover:border-orange-400' },
  { name: 'Linux', icon: Book, description: 'LinuC Level 1, 2, 3', link: '/certifications/linux', gradient: 'from-green-400 via-emerald-400 to-teal-400', borderColor: 'border-green-500/50 hover:border-green-400' },
  { name: 'Network', icon: Globe, description: 'CCNA', link: '/certifications/network', gradient: 'from-blue-400 via-cyan-400 to-sky-400', borderColor: 'border-blue-500/50 hover:border-blue-400' },
  { name: 'IPA', icon: Shield, description: '情報セキュリティマネジメント, ITパスポート', link: '/certifications/ipa', gradient: 'from-purple-400 via-violet-400 to-fuchsia-400', borderColor: 'border-purple-500/50 hover:border-purple-400' },
  { name: 'Programming', icon: Code, description: 'VBA Standard', link: '/certifications/programming', gradient: 'from-pink-400 via-rose-400 to-red-400', borderColor: 'border-pink-500/50 hover:border-pink-400' },
];

export default function CertificationsOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [startIndex, setStartIndex] = useState(0);
  
  const visibleCount = 4;
  const visibleCategories = certificationCategories.slice(startIndex, startIndex + visibleCount);
  
  const handlePrev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };
  
  const handleNext = () => {
    if (startIndex + visibleCount < certificationCategories.length) {
      setStartIndex(startIndex + 1);
    }
  };

  return (
    <section id="certifications-overview" className="py-24 bg-gray-900/50">
      <div className="w-full flex flex-col items-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="max-w-[1100px] w-full px-4 sm:px-6 lg:px-8"
        >
          <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-16 rounded-full"></div>

          <div className="relative">
            {/* Previous Button */}
            {startIndex > 0 && (
              <button
                onClick={handlePrev}
                className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-10 bg-blue-500/80 hover:bg-blue-600 text-white p-3 rounded-full transition-all shadow-lg hover:shadow-blue-500/50"
                aria-label="Previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Next Button */}
            {startIndex + visibleCount < certificationCategories.length && (
              <button
                onClick={handleNext}
                className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-10 bg-blue-500/80 hover:bg-blue-600 text-white p-3 rounded-full transition-all shadow-lg hover:shadow-blue-500/50"
                aria-label="Next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            <div className="flex flex-wrap justify-center gap-6 mx-auto">
              {visibleCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <motion.div
                    key={category.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="w-full sm:w-[240px]"
                  >
                    <Link
                      href={category.link}
                      className="block bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/50 transition-all hover:scale-105 hover:shadow-xl hover:shadow-blue-500/10"
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className={`p-4 bg-gradient-to-br ${category.gradient} rounded-full mb-4`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                        <p className="text-gray-300 text-sm">{category.description}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Navigation Dots */}
            {certificationCategories.length > visibleCount && (
              <div className="flex md:hidden justify-center gap-2 mt-8">
                {Array.from({ length: certificationCategories.length - visibleCount + 1 }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setStartIndex(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === startIndex ? 'bg-blue-500 w-6' : 'bg-gray-600'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
