import * as THREE from "three";
import { useMemo } from "react";
import { useMuseum } from "@/context/MuseumContext";
import { useTimelineZ } from "@/hooks/useTimelineZ";
import Artifact from "./Artifact";

const GEOGRAPHIES = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
const COLORS = [0xFFBA0A, 0xF14F11, 0x8DC73C, 0x0071BC, 0x9E005D];

export default function ArtifactManager() {
  const { data } = useMuseum();
  const { mapYearToZ } = useTimelineZ();

  const artifacts = useMemo(() => {
    if (!data || !data.objects) return [];

    return data.objects.map((obj: any, index: number) => {
      const laneIndex = GEOGRAPHIES.indexOf(obj.cultureName);
      if (laneIndex === -1) return null;

      // Position logic from legacy code
      const x = 6 * (6 / 5) * (laneIndex - (GEOGRAPHIES.length - 1) / 2) + (Math.random() - 0.5) * 4;
      const y = -10 + Math.random() * 5;
      const z = mapYearToZ(obj.dateCreated);

      const color = new THREE.Color(COLORS[laneIndex] || 0x0).getStyle();

      return {
        id: obj.bullet,
        position: [x, y, z] as [number, number, number],
        color,
        textureIndex: index % 16,
        data: obj
      };
    }).filter(Boolean);
  }, [data, mapYearToZ]);

  return (
    <group>
      {artifacts.map((art: any) => (
        <Artifact 
          key={art.id} 
          id={art.id} 
          position={art.position} 
          color={art.color} 
          textureIndex={art.textureIndex}
          data={art.data}
        />
      ))}
      
      <ArtifactConnections />
    </group>
  );
}

import ArtifactConnections from "./ArtifactConnections";
