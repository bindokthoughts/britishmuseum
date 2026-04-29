"use client";

import { useMemo, useRef, useEffect, useState } from "react";
import * as THREE from "three";
import { useFrame, useLoader } from "@react-three/fiber";
import { useMuseumStore } from "@/store/useMuseumStore";
import { useTimelineZ } from "@/hooks/useTimelineZ";

const vertexShader = `
  uniform float scale;
  uniform float time;
  varying vec3 vColor;
  void main() {
    vColor = color;
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    // Flowing animation logic from legacy
    p.xyz += (0.1 + 0.00001 * p.z * p.z) * vec3(
      sin(time + position.x + position.z),
      cos(time + position.y + position.z),
      sin(time + position.x + position.y + position.z)
    );
    gl_Position = projectionMatrix * p;
    gl_PointSize = scale * 350.0 / length(p.xyz);
  }
`;

const fragmentShader = `
  uniform sampler2D map;
  varying vec3 vColor;
  void main() {
    // Transparency logic using the blob texture
    gl_FragColor = vec4(vColor.xyz, 0.25 * pow(texture2D(map, vec2(gl_PointCoord.x, 1.0 - gl_PointCoord.y)).a, 2.0));
  }
`;

export default function TimelineTerrain() {
  const meshRef1 = useRef<THREE.Points>(null);
  const meshRef2 = useRef<THREE.Points>(null);
  const [data, setData] = useState<any>(null);
  
  // Load the blob texture used for the points
  const texture = useLoader(THREE.TextureLoader, "/img/blob_0.png");

  useEffect(() => {
    fetch("/js/landscapeCoords.json")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch(err => console.error("Failed to load terrain data:", err));
  }, []);

  const geometries = useMemo(() => {
    if (!data) return null;

    const createGeo = (layer: any, offset: number) => {
      const verts = new Float32Array(layer.coords);
      const colors = new Float32Array(layer.colors);
      
      for (let i = 0; i < verts.length; i++) {
        verts[i] = (verts[i] / 65535) * 447 - offset;
        colors[i] = (colors[i] / 16) * (0.63 - 0.365) + 0.365;
      }
      
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
      geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
      return geo;
    };

    return [
      createGeo(data[0], 227),
      createGeo(data[1], 216)
    ];
  }, [data]);

  const uniforms = useMemo(() => ({
    time: { value: 0 },
    scale: { value: 1.0 },
    map: { value: texture }
  }), [texture]);

  const currentYear = useMuseumStore((state) => state.currentYear);
  const { mapYearToZ } = useTimelineZ();
  
  const terrainDepth = 447 * 4.5; // Depth of one terrain mesh segment

  useFrame((state: any) => {
    uniforms.time.value = state.clock.getElapsedTime();
    uniforms.scale.value = window.innerWidth / 1000;

    // Infinite terrain looping logic
    const cameraZ = mapYearToZ(currentYear);
    const zPos = Math.floor(cameraZ / terrainDepth) * terrainDepth;
    
    if (meshRef1.current) meshRef1.current.position.z = zPos;
    if (meshRef2.current) meshRef2.current.position.z = zPos - terrainDepth;
  });

  if (!geometries) return null;

  return (
    <group position={[0, -20, 0]} scale={[2, 2, 4.5]}>
      <points ref={meshRef1} geometry={geometries[0]}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexColors
        />
      </points>
      <points ref={meshRef2} geometry={geometries[1]}>
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexColors
        />
      </points>
    </group>
  );
}
