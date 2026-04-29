"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useMuseumStore } from "@/store/useMuseumStore";
import { useTimelineZ } from "@/hooks/useTimelineZ";

export default function CameraRig() {
  const { camera, size } = useThree();
  const { mapYearToZ } = useTimelineZ();
  
  const currentYear = useMuseumStore((state) => state.currentYear);
  const targetYear = useMuseumStore((state) => state.targetYear);
  const setYear = useMuseumStore((state) => state.setYear);
  const setTargetYear = useMuseumStore((state) => state.setTargetYear);
  const isIntroFinished = useMuseumStore((state) => state.isIntroFinished);

  const targetPos = useRef(new THREE.Vector3(0, 2, 100));
  const lookAtTarget = useRef(new THREE.Vector3(0, 0, 0));
  const velocity = useRef(new THREE.Vector3(0, 0, 0));

  // Handle scroll to navigate through years
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Sensitivity factor
      const delta = e.deltaY * 0.5;
      setYear(currentYear - delta);
    };

    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, [currentYear, setYear]);

  useFrame((state, delta) => {
    const targetZ = mapYearToZ(currentYear) + 40;
    
    // Smoothly interpolate camera position
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.1);
    
    // Simple look-ahead logic
    lookAtTarget.current.set(0, -5, camera.position.z - 50);
    camera.lookAt(lookAtTarget.current);
    
    // Update projection if resizing
    camera.updateProjectionMatrix();
  });

  return null;
}
