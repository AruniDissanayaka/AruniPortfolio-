
"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingObject() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x += delta * 0.18;
    meshRef.current.rotation.y += delta * 0.3;

    meshRef.current.rotation.x +=
      state.pointer.y * delta * 0.15;

    meshRef.current.rotation.y +=
      state.pointer.x * delta * 0.15;
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.5}
      floatIntensity={1.2}
    >
      <mesh ref={meshRef} scale={1.35}>
        <torusKnotGeometry args={[1, 0.32, 180, 24]} />

        <meshStandardMaterial
          color="#f45ada"
          metalness={0.7}
          roughness={0.2}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <div className="hero-scene">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.2} />

        <directionalLight
          position={[3, 4, 5]}
          intensity={2}
        />

        <pointLight
          position={[-3, -2, 2]}
          color="#bf91c9"
          intensity={2}
        />

        <FloatingObject />

        <Sparkles
          count={70}
          scale={6}
          size={2}
          speed={0.4}
          color="#e3c8e9"
        />
      </Canvas>
    </div>
  );
}
