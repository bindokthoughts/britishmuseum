"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Globe, History, Zap } from 'lucide-react';

interface AboutOverlayProps {
  visible: boolean;
  onClose: () => void;
}

export default function AboutOverlay({ visible, onClose }: AboutOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-90 bg-black/80 backdrop-blur-md pointer-events-auto"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-6 pointer-events-none"
          >
            <div className="w-full max-w-2xl glass shadow-2xl rounded-3xl overflow-hidden pointer-events-auto">
              <div className="p-12 flex flex-col gap-10">
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-2">
                    <span className="text-primary font-display italic text-xl">The Project</span>
                    <h2 className="text-4xl font-display">About the Museum</h2>
                  </div>
                  <button 
                    onClick={onClose}
                    className="w-10 h-10 rounded-full glass hover:bg-white/10 transition-all flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-primary">
                      <Globe className="w-5 h-5" />
                      <h3 className="text-xs font-bold uppercase tracking-widest">Global Connection</h3>
                    </div>
                    <p className="text-sm leading-relaxed opacity-60">
                      The Museum of the World is an interactive experience created by the British Museum and Google Cultural Institute. It showcases how objects from different cultures are linked across time and space.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3 text-accent">
                      <History className="w-5 h-5" />
                      <h3 className="text-xs font-bold uppercase tracking-widest">Historical Span</h3>
                    </div>
                    <p className="text-sm leading-relaxed opacity-60">
                      Spanning over 2 million years of human history, this experience allows you to navigate through a 3D timeline of artifacts, from ancient tools to modern masterpieces.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <h4 className="text-sm font-bold">Interactive Navigation</h4>
                    <p className="text-xs opacity-40">Use your mouse or the timeline controls to travel through time.</p>
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <button 
                    onClick={onClose}
                    className="px-10 py-4 rounded-full bg-primary text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-primary/80 transition-all shadow-xl shadow-primary/20"
                  >
                    Begin Exploration
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
