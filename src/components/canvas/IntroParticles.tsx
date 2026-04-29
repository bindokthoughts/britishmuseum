"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useLoader } from "@react-three/fiber";
import { useMuseumStore } from "@/store/useMuseumStore";

const PARTICLE_COUNT = 5000;

export default function IntroParticles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const texture = useLoader(THREE.TextureLoader, "/img/blob_0.png");
  const introTime = useMuseumStore((state) => state.introTime);
  const updateIntroTime = useMuseumStore((state) => state.updateIntroTime);
  const isIntroFinished = useMuseumStore((state) => state.isIntroFinished);

  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = Math.random() * Math.PI * 2;
      const r = Math.sqrt(Math.random()) * 50;
      temp.push({
        position: new THREE.Vector3(Math.cos(t) * r, Math.sin(t) * r, (Math.random() - 0.5) * 100),
        scale: Math.random() * 0.5 + 0.1,
        color: new THREE.Color().setHSL(Math.random(), 0.7, 0.5),
        velocity: new THREE.Vector3((Math.random() - 0.5) * 0.1, (Math.random() - 0.5) * 0.1, 0)
      });
    }
    return temp;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (!meshRef.current || isIntroFinished) return;

    updateIntroTime(delta * 1000);

    particles.forEach((p, i) => {
      // Procedural movement logic - constant expansion
      p.position.add(p.velocity);
      
      // Turbulence
      p.position.x += Math.sin(state.clock.elapsedTime + i) * 0.01;
      p.position.y += Math.cos(state.clock.elapsedTime + i) * 0.01;

      // Toward the end of the intro, fly particles towards the screen/exit
      if (introTime > 8000) {
        // Accelerate towards camera (z increases)
        p.position.z += (introTime - 8000) * 0.0005;
        p.scale *= 0.99; // Shrink as they pass
      }

      dummy.position.copy(p.position);
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
      meshRef.current!.setColorAt(i, p.color);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  if (isIntroFinished) return null;

  return (
    <instancedMesh ref={meshRef} args={[new THREE.PlaneGeometry(1, 1), undefined, PARTICLE_COUNT]}>
      <meshBasicMaterial map={texture} transparent depthWrite={false} vertexColors />
    </instancedMesh>
  );
}
