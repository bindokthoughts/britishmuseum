"use client";

import MuseumCanvas from '@/components/canvas/MuseumCanvas';
import ObjectOverlay from '@/components/organisms/ObjectOverlay';
import AboutOverlay from '@/components/organisms/AboutOverlay';
import Header from '@/components/organisms/Header';
import IntroScroller from '@/components/organisms/IntroScroller';
import TimelineControls from '@/components/organisms/TimelineControls';
import { useMuseum } from '@/context/MuseumContext';

export default function Home() {
  const { aboutVisible, setAboutVisible } = useMuseum();

  return (
    <main className="w-full h-screen overflow-hidden bg-museum-bg text-white selection:bg-primary/30">
      <IntroScroller />
      <Header />
      <TimelineControls />
      <div className="fixed inset-0 z-0">
        <MuseumCanvas />
      </div>

      <ObjectOverlay />
      <AboutOverlay visible={aboutVisible} onClose={() => setAboutVisible(false)} />
    </main>
  );
}
