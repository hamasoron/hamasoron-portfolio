'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { profileData } from '../data/profile';
import {
  Cloud,
  Code,
  Workflow,
  Container,
  Monitor,
  Terminal,
  Database,
  Network,
} from 'lucide-react';
import * as SimpleIcons from 'react-icons/si';
import CircularProgress from './CircularProgress';

const iconMap: { [key: string]: any } = {
  cloud: Cloud,
  code: Code,
  workflow: Workflow,
  container: Container,
  monitor: Monitor,
  terminal: Terminal,
  database: Database,
  network: Network,
};

const colorMap: { [key: string]: string } = {
  cloud: 'text-blue-500',
  code: 'text-purple-500',
  workflow: 'text-orange-500',
  container: 'text-cyan-500',
  monitor: 'text-green-500',
  terminal: 'text-pink-500',
  database: 'text-yellow-500',
  network: 'text-indigo-500',
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 bg-gray-800/50">
      <div className="w-full flex flex-col items-center px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-7xl"
        >
          <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Tech Stack
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mx-auto mb-16 rounded-full"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {profileData.skills.map((skill, categoryIndex) => {
              const Icon = iconMap[skill.icon || 'code'];
              const color = colorMap[skill.icon || 'code'];
              
              return (
                <motion.div
                  key={skill.category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-blue-500/30 transition-all"
                >
                  <div className="flex items-center mb-6">
                    <div className={`p-3 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg mr-3`}>
                      <Icon className={`w-6 h-6 ${color}`} />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {skill.category}
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    {skill.items.map((item, itemIndex) => {
                      const IconComponent = item.icon ? (SimpleIcons as any)[item.icon] : undefined;
                      return (
                        <CircularProgress
                          key={item.name}
                          label={item.name}
                          percentage={item.level}
                          color={color}
                          delay={categoryIndex * 200 + itemIndex * 100}
                          icon={IconComponent}
                        />
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

