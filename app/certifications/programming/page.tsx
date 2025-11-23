'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowLeft, Award } from 'lucide-react';
import Link from 'next/link';
import Navigation from '../../components/Navigation';
import { profileData } from '../../data/profile';

export default function ProgrammingCertificationsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const programmingCerts = profileData.certifications.filter(cert => cert.category === 'Programming');

  return (
    <div className="min-h-screen bg-gray-900">
      <Navigation />
      <main className="pt-32 pb-16 px-4">
        <section className="bg-gray-800/50 min-h-screen">
          <div className="w-full flex flex-col items-center">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              className="max-w-[900px] w-full px-4 sm:px-6 lg:px-8"
            >
              <Link href="/#certifications-overview" className="inline-flex items-center text-gray-400 hover:text-blue-400 transition-colors mb-8">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Certifications
              </Link>
              <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Programming Certifications
              </h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 mx-auto mb-16 rounded-full"></div>

              <div className="flex flex-wrap justify-center gap-6">
                {programmingCerts.map((cert, index) => (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="w-full sm:w-[280px] bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-green-500/50 hover:border-green-400 hover:shadow-xl hover:shadow-green-500/20 flex flex-col items-center text-center"
                  >
                    <Award className="w-12 h-12 text-green-400 mb-4" />
                    <h3 className="text-lg font-bold text-white mb-1">{cert.name}</h3>
                    {cert.provider && (
                      <p className="text-sm text-gray-400">{cert.provider}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
}

