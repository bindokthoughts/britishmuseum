import { create } from 'zustand';

interface MuseumState {
  // Navigation
  currentYear: number;
  targetYear: number | null;
  cameraZMotion: number;
  
  // Selection & Hover
  selectedArtifactId: string | null;
  hoveredArtifactId: string | null;
  hoveredGeography: string | null;
  
  // Intro & Loading
  introState: number;
  introTime: number;
  loadingPercentage: number;
  isIntroFinished: boolean;
  
  // Filters
  categoryFilter: string | null;
  geographyFilter: string | null;
  
  // Audio
  isMuted: boolean;

  // Actions
  setYear: (year: number) => void;
  setTargetYear: (year: number | null) => void;
  setSelectedArtifact: (id: string | null) => void;
  setHoveredArtifact: (id: string | null) => void;
  setHoveredGeography: (geo: string | null) => void;
  setIntroState: (state: number) => void;
  setLoadingPercentage: (percent: number) => void;
  setCategoryFilter: (category: string | null) => void;
  setGeographyFilter: (geo: string | null) => void;
  toggleMuted: () => void;
  advanceIntro: () => void;
  updateIntroTime: (delta: number) => void;
  setIntroFinished: (finished: boolean) => void;
}

export const useMuseumStore = create<MuseumState>((set) => ({
  currentYear: 2015,
  targetYear: null,
  cameraZMotion: 0,
  
  selectedArtifactId: null,
  hoveredArtifactId: null,
  hoveredGeography: null,
  
  introState: 0,
  introTime: 0,
  loadingPercentage: 0,
  isIntroFinished: false,
  
  categoryFilter: null,
  geographyFilter: null,
  
  isMuted: false,

  setYear: (year) => set({ currentYear: year }),
  setTargetYear: (year) => set({ targetYear: year }),
  setSelectedArtifact: (id) => set({ selectedArtifactId: id }),
  setHoveredArtifact: (id) => set({ hoveredArtifactId: id }),
  setHoveredGeography: (geo) => set({ hoveredGeography: geo }),
  setIntroState: (state) => set({ introState: state }),
  setLoadingPercentage: (percent) => set({ loadingPercentage: percent }),
  setCategoryFilter: (category) => set({ categoryFilter: category }),
  setGeographyFilter: (geo) => set({ geographyFilter: geo }),
  toggleMuted: () => set((state) => ({ isMuted: !state.isMuted })),
  advanceIntro: () => set((state) => ({ 
    introState: Math.min(4, state.introState + 1) 
  })),
  updateIntroTime: (delta) => set((state) => ({ 
    introTime: state.introTime + delta,
    isIntroFinished: state.introTime + delta > 14000 // introLength from legacy code
  })),
  setIntroFinished: (finished) => set({ isIntroFinished: finished }),
}));
