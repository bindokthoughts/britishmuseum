"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useLoader } from "@react-three/fiber";
import { useMuseumStore } from "@/store/useMuseumStore";

const vertexShader = `
  varying vec2 vUv;
  varying float fog;
  void main() {
    vUv = uv;
    vec4 p = modelViewMatrix * vec4(position, 1.0);
    fog = pow(min(1.0, max(0.0, -(p.z+100.0) / 300.0)), 2.0);
    gl_Position = projectionMatrix * p;
  }
`;

const fragmentShader = `
  uniform sampler2D map;
  uniform vec3 color;
  varying vec2 vUv;
  varying float fog;
  void main() {
    // Mix the color with the fog background color
    gl_FragColor = vec4(mix(color, vec3(0.4, 0.408, 0.365), fog), pow(texture2D(map, vUv).a, 2.0));
  }
`;

interface ArtifactProps {
  id: string;
  position: [number, number, number];
  color: string;
  textureIndex: number;
  data: any;
}

export default function Artifact({ id, position, color, textureIndex, data }: ArtifactProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(THREE.TextureLoader, `/img/blob_${textureIndex % 16}.png`);
  
  const selectedId = useMuseumStore((state) => state.selectedArtifactId);
  const setSelectedId = useMuseumStore((state) => state.setSelectedArtifact);
  const setHoveredId = useMuseumStore((state) => state.setHoveredArtifact);
  
  const isSelected = selectedId === id;
  const originalPos = useMemo(() => new THREE.Vector3(...position), [position]);
  const floatOffset = useRef(Math.random() * 10);
  const velocity = useRef(new THREE.Vector3(0, 0, 0));

  const uniforms = useMemo(() => ({
    map: { value: texture },
    color: { value: new THREE.Color(color) }
  }), [texture, color]);

  useFrame((state) => {
    if (!meshRef.current) return;

    const t = state.clock.getElapsedTime() + floatOffset.current;
    
    // Floating animation logic
    const floatY = Math.sin(t * 0.5) * 0.2;
    const floatX = Math.cos(t * 0.3) * 0.1;
    
    const targetY = originalPos.y + floatY;
    const targetX = originalPos.x + floatX;

    // Smoothly transition to target position
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.05);
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, targetX, 0.05);
    
    // Scale effect for selection/hover
    const targetScale = isSelected ? 2.5 : 1.5;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <mesh
      ref={meshRef}
      position={originalPos}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedId(id);
      }}
      onPointerOver={() => setHoveredId(id)}
      onPointerOut={() => setHoveredId(null)}
    >
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
