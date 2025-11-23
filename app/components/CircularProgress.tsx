'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { IconType } from 'react-icons';

interface CircularProgressProps {
  percentage: number;
  label: string;
  color: string;
  delay?: number;
  icon?: IconType;
}

export default function CircularProgress({
  percentage,
  label,
  color,
  delay = 0,
  icon: Icon,
}: CircularProgressProps) {
  const [progress, setProgress] = useState(0);
  const radius = 45;
  const strokeWidth = 8;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage);
    }, delay);
    return () => clearTimeout(timer);
  }, [percentage, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      className="flex flex-col items-center"
    >
      {/* Icon */}
      {Icon && (
        <div className={`mb-2 ${color}`}>
          <Icon className="w-8 h-8" />
        </div>
      )}
      <div className="relative w-28 h-28">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={radius}
            cy={radius}
            r={normalizedRadius}
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            className="text-gray-700"
          />
          {/* Progress circle */}
          <circle
            cx={radius}
            cy={radius}
            r={normalizedRadius}
            strokeWidth={strokeWidth}
            stroke="currentColor"
            fill="transparent"
            className={color}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.5s ease-in-out',
            }}
          />
        </svg>
        {/* Percentage text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{progress}%</span>
        </div>
      </div>
      {/* Label */}
      <p className="mt-3 text-sm font-medium text-gray-300 text-center">{label}</p>
    </motion.div>
  );
}

