"use client";

/**
 * HeroWireframe
 *
 * Three.js wireframe icosahedron rendered via React Three Fiber.
 * Brass-colored wireframe at 15% opacity with slow rotation.
 * Positioned slightly right and down for asymmetric visual interest.
 *
 * This component is lazy-loaded by the Hero section to avoid
 * blocking initial page paint.
 */

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WireframeIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.03;
      meshRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <mesh ref={meshRef} position={[2, -1, 0]}>
      <icosahedronGeometry args={[3, 1]} />
      <meshBasicMaterial
        color="#C8A97E"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  );
}

export default function HeroWireframe() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    // Delay Three.js init slightly to prioritize LCP
    const timer = setTimeout(() => setShouldRender(true), 500);
    return () => clearTimeout(timer);
  }, []);

  if (!shouldRender) return null;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ alpha: true, antialias: true }}
      dpr={[1, 1.5]}
    >
      <WireframeIcosahedron />
    </Canvas>
  );
}
