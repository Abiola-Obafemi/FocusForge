import React from 'react';
import { motion } from 'motion/react';

interface CreatureProps {
  level: number;
  isFocusing?: boolean;
}

export function Creature({ level, isFocusing }: CreatureProps) {
  // Evolution stages based on level
  const stage = level >= 10 ? 3 : level >= 5 ? 2 : 1;
  
  // Base colors for the creature
  const colors = {
    body: 'fill-blue-500',
    eyes: 'fill-white',
    accent: 'fill-yellow-400',
  };

  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      {/* Glow Effect */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute w-32 h-32 bg-blue-500/20 rounded-full blur-2xl"
      />

      <motion.svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-2xl"
        animate={isFocusing ? {
          y: [0, -5, 0],
          scale: [1, 1.02, 1],
        } : {
          y: [0, -3, 0],
        }}
        transition={{
          duration: isFocusing ? 1.5 : 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        {/* Stage 1: Small Blob */}
        {stage === 1 && (
          <g>
            <circle cx="50" cy="60" r="25" className={colors.body} />
            <circle cx="42" cy="55" r="3" className={colors.eyes} />
            <circle cx="58" cy="55" r="3" className={colors.eyes} />
            <motion.path
              d="M 45 65 Q 50 70 55 65"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              animate={{ d: isFocusing ? "M 45 68 Q 50 68 55 68" : "M 45 65 Q 50 70 55 65" }}
            />
          </g>
        )}

        {/* Stage 2: Growing Creature with Ears/Horns */}
        {stage === 2 && (
          <g>
            <path d="M 30 80 Q 50 20 70 80 Z" className={colors.body} />
            <circle cx="40" cy="55" r="4" className={colors.eyes} />
            <circle cx="60" cy="55" r="4" className={colors.eyes} />
            <path d="M 25 40 L 35 55 L 20 50 Z" className={colors.body} />
            <path d="M 75 40 L 65 55 L 80 50 Z" className={colors.body} />
            <motion.path
              d="M 45 65 Q 50 72 55 65"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* Stage 3: Majestic Focus Spirit */}
        {stage === 3 && (
          <g>
            <path d="M 20 80 Q 50 10 80 80 Q 50 90 20 80" className={colors.body} />
            <path d="M 50 10 L 40 0 L 60 0 Z" className="fill-yellow-400" />
            <circle cx="40" cy="45" r="5" className={colors.eyes} />
            <circle cx="60" cy="45" r="5" className={colors.eyes} />
            <path d="M 10 50 Q 20 40 30 50" fill="none" stroke="currentColor" className="text-blue-500/40" strokeWidth="4" />
            <path d="M 90 50 Q 80 40 70 50" fill="none" stroke="currentColor" className="text-blue-500/40" strokeWidth="4" />
            <motion.path
              d="M 42 60 Q 50 68 58 60"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Floating particles */}
            <motion.circle
              cx="20" cy="20" r="2" className="fill-yellow-400"
              animate={{ y: [-5, 5, -5], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.circle
              cx="80" cy="30" r="2" className="fill-yellow-400"
              animate={{ y: [5, -5, 5], opacity: [0, 1, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </g>
        )}
      </motion.svg>
      
      {/* Platform */}
      <div className="absolute bottom-4 w-32 h-4 bg-black/5 rounded-[100%] blur-sm -z-10" />
    </div>
  );
}
