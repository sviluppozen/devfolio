
import React from 'react';
import { motion } from 'framer-motion';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export const GlitchText: React.FC<GlitchTextProps> = ({ text, className = "" }) => {
  return (
    <div className={`relative inline-block ${className}`}>
      <motion.span
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 -z-10 text-red-500 opacity-0"
        animate={{
          opacity: [0, 0.5, 0],
          x: [-2, 2, -1, 1, 0],
          y: [1, -1, 1, -1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.2,
          repeatDelay: 3,
        }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute top-0 left-0 -z-20 text-blue-500 opacity-0"
        animate={{
          opacity: [0, 0.5, 0],
          x: [2, -2, 1, -1, 0],
          y: [-1, 1, -1, 1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 0.2,
          repeatDelay: 2.8,
        }}
      >
        {text}
      </motion.span>
    </div>
  );
};
