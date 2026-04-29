"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';

export default function TimelineControls() {
  const moveCamera = (direction: 'up' | 'down') => {
    const event = direction === 'up' ? 'moveCameraUp' : 'moveCameraDown';
    window.dispatchEvent(new CustomEvent(event));
  };

  const stopCamera = () => {
    window.dispatchEvent(new CustomEvent('stopCameraMotion'));
  };

  return (
    <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-6 pointer-events-none">
      {/* Navigation Buttons */}
      <div className="flex gap-4 pointer-events-auto">
        <button 
          onMouseDown={() => moveCamera('up')}
          onMouseUp={stopCamera}
          onMouseLeave={stopCamera}
          onTouchStart={() => moveCamera('up')}
          onTouchEnd={stopCamera}
          className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all group"
        >
          <ChevronUp className="w-6 h-6 opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 transition-all" />
        </button>
        
        <button 
          onMouseDown={() => moveCamera('down')}
          onMouseUp={stopCamera}
          onMouseLeave={stopCamera}
          onTouchStart={() => moveCamera('down')}
          onTouchEnd={stopCamera}
          className="w-14 h-14 rounded-full glass flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all group"
        >
          <ChevronDown className="w-6 h-6 opacity-60 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all" />
        </button>
      </div>

      {/* Modern Scrubbing Timeline */}
      <div className="pointer-events-auto glass rounded-full px-8 py-4 flex items-center gap-12 shadow-2xl backdrop-blur-2xl border border-white/5">
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-40">Timeline</span>
          <div className="flex items-end gap-1.5 h-6">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i} 
                className={`w-0.5 rounded-full bg-white transition-all ${
                  i % 5 === 0 ? 'h-full opacity-30' : 'h-1/2 opacity-10'
                }`} 
              />
            ))}
          </div>
        </div>

        <div className="flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase">
          <button className="opacity-40 hover:opacity-100 hover:text-primary transition-all">2M BC</button>
          <button className="opacity-100 text-primary transition-all">BC/AD</button>
          <button className="opacity-40 hover:opacity-100 hover:text-primary transition-all">Today</button>
        </div>
      </div>
      
      {/* Scroll indicator for intro */}
      <motion.div 
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-[9px] uppercase tracking-[0.4em] font-bold opacity-30 mt-4"
      >
        Scroll to Explore
      </motion.div>
    </div>
  );
}
