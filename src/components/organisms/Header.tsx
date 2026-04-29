"use client";

import React, { useState } from 'react';
import { useMuseum } from '@/context/MuseumContext';
import { Menu, Share2, Volume2, VolumeX, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const { toggleAudioMuted, audioMuted, selectedCategory, setSelectedCategory, setAboutVisible } = useMuseum();
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const categoryNames = [
    { name: 'Art and design', color: 'bg-[#FFBA0A]' },
    { name: 'Living and dying', color: 'bg-[#F14F11]' },
    { name: 'Power and identity', color: 'bg-[#8DC73C]' },
    { name: 'Religion and belief', color: 'bg-[#9E005D]' },
    { name: 'Trade and conflict', color: 'bg-[#0071BC]' }
  ];

  const share = (mode: string) => {
    let share_url = "";
    const currentUrl = encodeURIComponent(window.location.href);
    if (mode === 'twitter') {
      share_url = `https://twitter.com/intent/tweet?text=${encodeURIComponent("Exploring human history at The Museum of the World")}&url=${currentUrl}`;
    } else if (mode === "facebook") {
      share_url = `https://www.facebook.com/sharer/sharer.php?u=${currentUrl}`;
    }
    if (share_url) window.open(share_url, 'Share this', 'width=500,height=350');
  };

  return (
    <>
      {/* Top Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-start p-6 pointer-events-none">
        <div className="pointer-events-auto">
          <a href="/" className="group flex flex-col gap-0.5">
            <span className="text-xs tracking-[0.3em] font-light opacity-60 group-hover:opacity-100 transition-opacity uppercase">The</span>
            <span className="text-2xl font-display leading-none tracking-tight">MUSEUM <span className="text-primary italic">of the</span> WORLD</span>
          </a>
        </div>

        <div className="flex gap-4 pointer-events-auto">
          <button 
            onClick={() => setShareOpen(!shareOpen)}
            className="w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-white/10 transition-all active:scale-95"
          >
            <Share2 className="w-5 h-5 opacity-70" />
          </button>
          
          <button 
            onClick={toggleAudioMuted}
            className="w-12 h-12 flex items-center justify-center rounded-full glass hover:bg-white/10 transition-all active:scale-95"
          >
            {audioMuted ? <VolumeX className="w-5 h-5 opacity-70 text-primary" /> : <Volume2 className="w-5 h-5 opacity-70" />}
          </button>

          <button 
            onClick={() => setMenuOpen(true)}
            className="px-6 h-12 flex items-center gap-3 rounded-full glass hover:bg-white/10 transition-all active:scale-95 font-medium tracking-wide text-sm"
          >
            <Menu className="w-5 h-5" />
            <span>EXPLORE</span>
          </button>
        </div>
      </header>

      {/* Category Selection Sidebar */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4 pointer-events-none">
        {categoryNames.map((cat, i) => (
          <motion.button
            key={cat.name}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)}
            className={`pointer-events-auto group flex items-center gap-4 transition-all ${
              selectedCategory && selectedCategory !== cat.name ? 'opacity-30 scale-95 grayscale' : 'opacity-100'
            }`}
          >
            <div className={`w-3 h-3 rounded-full ${cat.color} shadow-lg shadow-black/20 group-hover:scale-125 transition-transform`} />
            <span className={`text-xs font-semibold tracking-widest uppercase transition-all ${
              selectedCategory === cat.name ? 'translate-x-1 text-white' : 'text-white/40 group-hover:text-white/80'
            }`}>
              {cat.name}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-60 bg-museum-bg/95 backdrop-blur-2xl flex items-center justify-center"
          >
            <button 
              onClick={() => setMenuOpen(false)}
              className="absolute top-8 right-8 w-14 h-14 flex items-center justify-center rounded-full glass hover:bg-white/10 transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="container max-w-4xl px-12 py-24 flex flex-col gap-12">
              <div className="flex flex-col gap-2">
                <span className="text-primary font-display italic text-2xl">Discover</span>
                <h2 className="text-6xl font-display">Our Shared History</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="flex flex-col gap-6">
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase opacity-40">Jump to Year</h3>
                  <div className="flex flex-wrap gap-x-8 gap-y-4 text-3xl font-display font-light">
                    {["2,000,000 BC", "5,000 BC", "3,000 BC", "BC/AD", "AD 500", "AD 1000", "2024"].map(year => (
                      <button key={year} className="hover:text-primary transition-colors hover:italic">{year}</button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-6">
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase opacity-40">About the Project</h3>
                  <p className="text-lg opacity-60 leading-relaxed">
                    The Museum of the World is an interactive experience that shows how human history is connected across the globe.
                  </p>
                  <button 
                    onClick={() => { setAboutVisible(true); setMenuOpen(false); }}
                    className="self-start text-primary border-b border-primary/20 pb-1 hover:border-primary transition-all"
                  >
                    Read more
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {shareOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-24 right-24 z-50 glass-card p-8 w-64 flex flex-col gap-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="font-display text-xl">Share</h2>
              <button onClick={() => setShareOpen(false)}><X className="w-4 h-4 opacity-40" /></button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => share('twitter')} className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center text-sky-400">T</div>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Twitter</span>
              </button>
              <button onClick={() => share('facebook')} className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">F</div>
                <span className="text-[10px] uppercase font-bold tracking-widest opacity-40">Facebook</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
