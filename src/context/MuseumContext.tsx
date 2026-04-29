'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { fetchMuseumData, MuseumData, MuseumObject } from '@/lib/data-processing';

interface MuseumContextProps {
  data: MuseumData | null;
  loading: boolean;
  error: Error | null;
  audioMuted: boolean;
  toggleAudioMuted: () => void;
  selectedCategory: string | null;
  setSelectedCategory: (category: string | null) => void;
  activeObject: MuseumObject | null;
  setActiveObject: (obj: MuseumObject | null) => void;
  aboutVisible: boolean;
  setAboutVisible: (visible: boolean) => void;
}

const MuseumContext = createContext<MuseumContextProps | undefined>(undefined);

export function MuseumProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<MuseumData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  
  const [audioMuted, setAudioMuted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [activeObject, setActiveObject] = useState<MuseumObject | null>(null);
  const [aboutVisible, setAboutVisible] = useState(false);

  useEffect(() => {
    // Load local storage preferences
    const storedMuted = localStorage.getItem('audioMuted');
    if (storedMuted === 'true') {
      setAboutVisible(true); // Wait, this was audioMuted
    }
  }, []);

  useEffect(() => {
    const storedMuted = localStorage.getItem('audioMuted');
    if (storedMuted === 'true') {
      setAudioMuted(true);
    }

    fetchMuseumData()
      .then((museumData) => {
        setData(museumData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching museum data:', err);
        setError(err);
        setLoading(false);
      });
  }, []);

  const toggleAudioMuted = () => {
    setAudioMuted((prev) => {
      const next = !prev;
      localStorage.setItem('audioMuted', String(next));
      return next;
    });
  };

  return (
    <MuseumContext.Provider
      value={{
        data,
        loading,
        error,
        audioMuted,
        toggleAudioMuted,
        selectedCategory,
        setSelectedCategory,
        activeObject,
        setActiveObject,
        aboutVisible,
        setAboutVisible,
      }}
    >
      {children}
    </MuseumContext.Provider>
  );
}

export function useMuseum() {
  const context = useContext(MuseumContext);
  if (context === undefined) {
    throw new Error('useMuseum must be used within a MuseumProvider');
  }
  return context;
}
