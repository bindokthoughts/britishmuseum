"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroScroller() {
  const [loadingPercentage, setLoadingPercentage] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleProgress = (e: any) => {
      setLoadingPercentage(e.detail.percentage);
    };
    const handleIntroState = (e: any) => {
      if (e.detail.state >= 4) {
        setVisible(false);
      }
    };

    window.addEventListener('loadingProgress', handleProgress);
    window.addEventListener('introStateChange', handleIntroState);

    return () => {
      window.removeEventListener('loadingProgress', handleProgress);
      window.removeEventListener('introStateChange', handleIntroState);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-100 bg-museum-bg flex flex-col items-center justify-center pointer-events-none"
        >
          {/* Logo / Title */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex flex-col items-center gap-4 mb-24"
          >
            <span className="text-primary font-display italic text-2xl">The British Museum</span>
            <div className="h-px w-12 bg-white/10" />
            <h1 className="text-4xl font-display tracking-widest uppercase">Museum of the World</h1>
          </motion.div>

          {/* Loading Progress */}
          <div className="relative w-64 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              className="absolute inset-y-0 left-0 bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${loadingPercentage}%` }}
              transition={{ type: "spring", bounce: 0, duration: 0.5 }}
            />
          </div>
          
          <motion.span 
            className="mt-4 text-[10px] font-bold tracking-[0.3em] uppercase opacity-30"
          >
            Gathering History {loadingPercentage}%
          </motion.span>

          {loadingPercentage >= 100 && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => {
                if (window.resumeExperience) window.resumeExperience();
              }}
              className="mt-12 px-8 py-3 glass-card text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/10 transition-colors pointer-events-auto cursor-pointer"
            >
              Begin Journey
            </motion.button>
          )}

          {/* Connected Text Background */}
          <div className="absolute inset-0 z-[-1] overflow-hidden opacity-[0.02] flex items-center justify-center">
            <span className="text-[30vw] font-display font-bold leading-none select-none">HISTORY</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
