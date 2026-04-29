"use client";

import React, { useState } from 'react';
import { useMuseum } from '@/context/MuseumContext';
import { X, ExternalLink, Share2, Play, ChevronLeft, ChevronRight, MapPin, Headphones } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ObjectOverlay() {
  const { activeObject, setActiveObject, data } = useMuseum();
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  
  if (!activeObject) return null;

  const closeObject = () => setActiveObject(null);
  
  const mainImageUrl = activeObject.mainImageURL?.replace('http:', 'https:');
  const slideshowItems = activeObject.images || [];

  return (
    <AnimatePresence>
      {activeObject && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeObject}
            className="fixed inset-0 z-70 bg-black/60 backdrop-blur-sm pointer-events-auto"
          />

          {/* Side Panel */}
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full md:w-[600px] z-80 glass shadow-2xl overflow-y-auto pointer-events-auto flex flex-col"
          >
            {/* Header / Image Section */}
            <div className="relative aspect-4/3 w-full overflow-hidden">
              <img 
                src={mainImageUrl} 
                alt={activeObject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-museum-bg via-transparent to-transparent opacity-80" />
              
              <button 
                onClick={closeObject}
                className="absolute top-6 right-6 w-10 h-10 rounded-full glass hover:bg-white/20 transition-all flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-8 left-8 right-8">
                <span className="text-xs font-bold tracking-[0.2em] uppercase text-primary mb-2 block">
                  {activeObject.subCultureName || activeObject.cultureName || "Artifact"}
                </span>
                <h2 className="text-4xl font-display leading-tight" dangerouslySetInnerHTML={{ __html: activeObject.title }} />
              </div>
            </div>

            {/* Content Section */}
            <div className="p-8 flex flex-col gap-10">
              {/* Description */}
              <div className="flex flex-col gap-4">
                <div 
                  className="text-lg leading-relaxed opacity-80 prose prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: activeObject.descriptionHTML }} 
                />
              </div>

              {/* Media Gallery */}
              {slideshowItems.length > 1 && (
                <div className="flex flex-col gap-4">
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase opacity-40">Gallery</h3>
                  <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                    {slideshowItems.map((image, idx) => (
                      <button 
                        key={idx}
                        onClick={() => setZoomedImage(image.mainURL?.replace('http:', 'https:'))}
                        className="shrink-0 w-32 h-32 rounded-xl overflow-hidden border border-white/10 hover:border-primary/50 transition-colors"
                      >
                        <img 
                          src={image.thumbnailURL?.replace('http:', 'https:')} 
                          className="w-full h-full object-cover"
                          alt={`Thumbnail ${idx}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Audio / Additional Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {activeObject.audioClips && activeObject.audioClips.length > 0 && (
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <Headphones className="w-5 h-5 text-primary" />
                      <h3 className="text-sm font-bold uppercase tracking-wider">Audio Guide</h3>
                    </div>
                    <audio 
                      src={activeObject.audioClips[0].mainURL} 
                      controls 
                      className="w-full h-8 opacity-50 hover:opacity-100 transition-opacity"
                    />
                  </div>
                )}

                {activeObject.mapParams && (
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-accent" />
                      <h3 className="text-sm font-bold uppercase tracking-wider">Origin</h3>
                    </div>
                    <span className="text-sm opacity-60">Found in {activeObject.siteName || "Global Excavation"}</span>
                  </div>
                )}
              </div>

              {/* Related Objects */}
              {activeObject.relatedNodes && activeObject.relatedNodes.length > 0 && data && (
                <div className="flex flex-col gap-6 pt-10 border-t border-white/10">
                  <h3 className="text-xs font-bold tracking-[0.2em] uppercase opacity-40">Related Discoveries</h3>
                  <div className="grid grid-cols-3 gap-4">
                    {activeObject.relatedNodes.slice(0, 3).map((relatedId, idx) => {
                      const related = data.objectIndex[relatedId];
                      if (!related) return null;
                      return (
                        <button 
                          key={idx}
                          onClick={() => setActiveObject(related)}
                          className="group flex flex-col gap-3 text-left"
                        >
                          <div className="aspect-square rounded-xl overflow-hidden border border-white/10 group-hover:border-primary/50 transition-all">
                            <img 
                              src={related.thumbnailURL?.replace('http:', 'https:')} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              alt={related.title}
                            />
                          </div>
                          <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 group-hover:opacity-100 truncate">
                            {related.title.replace(/<\/?[^>]+(>|$)/g, "")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer / Actions */}
            <div className="mt-auto p-8 border-t border-white/5 flex justify-between items-center bg-white/2">
              <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-50 hover:opacity-100 transition-opacity">
                <Share2 className="w-4 h-4" />
                <span>Share Discovery</span>
              </button>
              <a 
                href={`https://www.britishmuseum.org/collection/object/${activeObject.id}`} 
                target="_blank"
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary"
              >
                <span>View in Collection</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </>
      )}

      {/* Image Zoom Overlay */}
      {zoomedImage && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-100 bg-black/90 flex items-center justify-center p-12 cursor-zoom-out"
        >
          <img src={zoomedImage} className="max-w-full max-h-full object-contain shadow-2xl" alt="Zoomed" />
          <button className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
            <X className="w-8 h-8" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
