"use client";

import { useMemo } from "react";
import { Text } from "@react-three/drei";
import { useTimelineZ } from "@/hooks/useTimelineZ";
import * as THREE from "three";

const YEARS = [
  -2e6, -1e6, -500e3, -5e3, -4e3, -3e3, -2e3, -1e3,
  -500, -400, -300, -200, -100, 0,
  100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 
  1100, 1200, 1300, 1400, 1500, 1600, 1700, 1800, 1900, 2000
];

function formatYear(year: number) {
  if (year === 0) return "BC / AD";
  if (year < 0) {
    const absYear = Math.abs(year);
    return absYear >= 10000 ? absYear.toLocaleString() + " BC" : absYear + " BC";
  }
  return "AD " + year;
}

export default function TimelineMarkers() {
  const { mapYearToZ } = useTimelineZ();

  const yearMarkers = useMemo(() => {
    return YEARS.map((year) => ({
      year,
      z: mapYearToZ(year),
      label: formatYear(year),
    }));
  }, [mapYearToZ]);

  return (
    <group>
      {/* Year Labels and Lines */}
      {yearMarkers.map((marker) => (
        <group key={marker.year} position={[0, -10, marker.z]}>
          {/* Horizontal Line */}
          <line>
            <bufferGeometry attach="geometry" setFromPoints={[
              new THREE.Vector3(-15, 0, 0),
              new THREE.Vector3(15, 0, 0)
            ]} />
            <lineBasicMaterial attach="material" color="#CCCCCC" transparent opacity={0.3} />
          </line>
          
          {/* Year Text */}
          <Text
            position={[-20, 0.5, 0]}
            fontSize={1.2}
            color="white"
            anchorX="right"
          >
            {marker.label}
          </Text>
        </group>
      ))}

      {/* Vertical Region Tracks */}
      <TimelineTracks />

      {/* Time Arrow (Decorative) */}
      <TimeArrow />
    </group>
  );
}

const GEOGRAPHIES = ['Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];
const COLORS = [0xFFBA0A, 0xF14F11, 0x8DC73C, 0x0071BC, 0x9E005D];

function TimelineTracks() {
  const { mapYearToZ } = useTimelineZ();
  const zStart = mapYearToZ(2015);
  const zEnd = mapYearToZ(-2e6);

  return (
    <group position={[0, -10.1, 0]}>
      {GEOGRAPHIES.map((geo, i) => {
        const x = 6 * (6 / 5) * (i - (GEOGRAPHIES.length - 1) / 2);
        return (
          <line key={geo}>
            <bufferGeometry attach="geometry" setFromPoints={[
              new THREE.Vector3(x, 0, zStart),
              new THREE.Vector3(x, 0, zEnd)
            ]} />
            <lineBasicMaterial attach="material" color={COLORS[i]} transparent opacity={0.4} />
          </line>
        );
      })}
    </group>
  );
}

function TimeArrow() {
  // Simplification of the legacy createTimeArrow
  return (
    <group position={[-35, -5, 40]}>
      <Text fontSize={1.5} color="white" rotation={[-0.4, 0, 0]}>
        TIME
      </Text>
      {/* Visual arrow components would go here */}
    </group>
  );
}
