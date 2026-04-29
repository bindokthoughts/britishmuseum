import { useEffect, useRef, useCallback } from 'react';
import { useMuseumStore } from '@/store/useMuseumStore';

export function useAudioManager() {
  const isMuted = useMuseumStore((state) => state.isMuted);
  const isIntroFinished = useMuseumStore((state) => state.isIntroFinished);
  
  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const effectsRefs = useRef<HTMLAudioElement[]>([]);

  useEffect(() => {
    // Initialize background audio
    bgAudioRef.current = new Audio('/img/sounds/background.mp3');
    bgAudioRef.current.loop = true;
    
    // Initialize effects
    for (let i = 1; i <= 9; i++) {
      const effect = new Audio(`/img/sounds/0${i}.mp3`);
      effectsRefs.current.push(effect);
    }

    return () => {
      bgAudioRef.current?.pause();
      bgAudioRef.current = null;
      effectsRefs.current = [];
    };
  }, []);

  useEffect(() => {
    if (bgAudioRef.current) {
      bgAudioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const playBackground = useCallback(() => {
    bgAudioRef.current?.play().catch(e => console.log("Audio play blocked by browser"));
  }, []);

  const playEffect = useCallback((index: number) => {
    if (isMuted) return;
    const effect = effectsRefs.current[index % effectsRefs.current.length];
    if (effect) {
      effect.currentTime = 0;
      effect.play().catch(() => {});
    }
  }, [isMuted]);

  useEffect(() => {
    if (isIntroFinished) {
      playBackground();
    }
  }, [isIntroFinished, playBackground]);

  return { playEffect };
}
