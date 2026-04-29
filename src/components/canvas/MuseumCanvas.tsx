"use client";

import { Canvas } from "@react-three/fiber";
import { PerspectiveCamera, AdaptiveEvents, Preload } from "@react-three/drei";
import { useMuseumStore } from "@/store/useMuseumStore";
import { useEffect } from "react";

// This will be our main container for the 3D world
export default function MuseumCanvas() {
  return (
    <div className="w-full h-full bg-[#66685D]">
      <Canvas
        shadows
        dpr={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
        gl={{ antialias: true }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0x66685D, 1.0);
        }}
      >
        {/* Fog configuration from legacy code */}
        <fog attach="fog" args={[0x66685D, 100, 400]} />
        
        {/* Main Camera */}
        <PerspectiveCamera
          makeDefault
          fov={50}
          near={1}
          far={3000}
          position={[0, 2, 100]}
        />

        {/* Lighting */}
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />

        {/* Content goes here */}
        <SceneContent />

        {/* Performance optimizations */}
        <AdaptiveEvents />
        <Preload all />
      </Canvas>
      
      {/* 2D UI Overlays can be added here or in a parent */}
    </div>
  );
}

import TimelineTerrain from "./TimelineTerrain";
import TimelineMarkers from "./TimelineMarkers";
import CameraRig from "./CameraRig";
import ArtifactManager from "./ArtifactManager";
import IntroParticles from "./IntroParticles";
import { useAudioManager } from "@/hooks/useAudioManager";

function SceneContent() {
  const isIntroFinished = useMuseumStore((state) => state.isIntroFinished);
  const setIntroFinished = useMuseumStore((state) => state.setIntroFinished);
  const { playEffect } = useAudioManager();

  // Simulate loading progress for the UI
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 10;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      window.dispatchEvent(new CustomEvent('loadingProgress', { detail: { percentage: Math.round(progress) } }));
    }, 200);

    // Global hook for the UI to start the experience
    (window as any).resumeExperience = () => {
      window.dispatchEvent(new CustomEvent('introStateChange', { detail: { state: 4 } }));
      setIntroFinished(true);
    };

    return () => clearInterval(interval);
  }, [setIntroFinished]);
  
  return (
    <>
      <CameraRig />
      {!isIntroFinished && <IntroParticles />}
      {isIntroFinished && (
        <>
          <TimelineTerrain />
          <TimelineMarkers />
          <ArtifactManager />
        </>
      )}
    </>
  );
}
