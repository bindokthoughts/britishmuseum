"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useMuseumStore } from "@/store/useMuseumStore";
import { useMuseum } from "@/context/MuseumContext";
import { useTimelineZ } from "@/hooks/useTimelineZ";

const GEOGRAPHIES = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

export default function ArtifactConnections() {
  const selectedId = useMuseumStore((state) => state.selectedArtifactId);
  const { data } = useMuseum();
  const { mapYearToZ } = useTimelineZ();
  const groupRef = useRef<THREE.Group>(null);

  const connections = useMemo(() => {
    if (!selectedId || !data || !data.objects) return [];

    const selectedObj = data.objects.find((o: any) => o.bullet === selectedId);
    if (!selectedObj || !(selectedObj as any).related) return [];

    const startLane = GEOGRAPHIES.indexOf(selectedObj.cultureName);
    const startX = 6 * (6 / 5) * (startLane - (GEOGRAPHIES.length - 1) / 2);
    const startZ = mapYearToZ(selectedObj.dateCreated);
    const startPos = new THREE.Vector3(startX, -10, startZ);

    return (selectedObj as any).related.map((relId: string) => {
      const targetObj = data.objects.find((o: any) => o.bullet === relId);
      if (!targetObj) return null;

      const targetLane = GEOGRAPHIES.indexOf(targetObj.cultureName);
      const targetX = 6 * (6 / 5) * (targetLane - (GEOGRAPHIES.length - 1) / 2);
      const targetZ = mapYearToZ(targetObj.dateCreated);
      const targetPos = new THREE.Vector3(targetX, -10, targetZ);

      return { startPos, targetPos, id: relId };
    }).filter(Boolean);
  }, [selectedId, data, mapYearToZ]);

  useFrame((state) => {
    if (groupRef.current) {
      // Pulsing effect logic
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 5) * 0.1;
      groupRef.current.children.forEach((child: any) => {
        if (child.material) {
          child.material.opacity = 0.3 + Math.sin(state.clock.getElapsedTime() * 3) * 0.2;
        }
      });
    }
  });

  if (connections.length === 0) return null;

  return (
    <group ref={groupRef}>
      {connections.map((conn: any) => (
        <line key={conn.id}>
          <bufferGeometry attach="geometry" setFromPoints={[conn.startPos, conn.targetPos]} />
          <lineBasicMaterial attach="material" color="#FFFFFF" transparent opacity={0.5} />
        </line>
      ))}
    </group>
  );
}
