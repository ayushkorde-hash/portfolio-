"use client";

import { Float, Sparkles } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";

function IdentityCore() {
  return <group>
    <mesh>
      <icosahedronGeometry args={[1.18, 5]}/>
      <meshPhysicalMaterial color="#d7d5d1" metalness={0.86} roughness={0.16} clearcoat={1} clearcoatRoughness={0.1} emissive="#54110e" emissiveIntensity={0.24}/>
    </mesh>
    <mesh scale={1.014}>
      <icosahedronGeometry args={[1.18, 2]}/>
      <meshBasicMaterial color="#f2f0ec" wireframe transparent opacity={0.34}/>
    </mesh>
    <mesh scale={1.065}>
      <icosahedronGeometry args={[1.18, 1]}/>
      <meshBasicMaterial color="#d63830" wireframe transparent opacity={0.2}/>
    </mesh>
    <mesh position={[0.55, 0.62, 0.48]}>
      <sphereGeometry args={[0.085, 24, 24]}/>
      <meshStandardMaterial color="#f3efea" emissive="#d63830" emissiveIntensity={0.75} metalness={0.45} roughness={0.2}/>
    </mesh>
  </group>;
}

function PortalContents() {
  const group = useRef<THREE.Group>(null);
  const target = useRef(new THREE.Vector2());
  const reducedMotion = useReducedMotion();

  useFrame((_, delta) => {
    if (!group.current || reducedMotion) return;
    group.current.rotation.y += (target.current.x * 0.38 - group.current.rotation.y) * Math.min(1, delta * 3.2);
    group.current.rotation.x += (-target.current.y * 0.2 - group.current.rotation.x) * Math.min(1, delta * 3.2);
    group.current.rotation.z += delta * 0.035;
  });

  const move = (event: ThreeEvent<PointerEvent>) => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    target.current.set(event.pointer.x, event.pointer.y);
  };
  const reset = () => target.current.set(0, 0);

  return <group ref={group} onPointerMove={move} onPointerLeave={reset}>
    <mesh rotation={[0.95, 0.1, 0.18]}>
      <torusGeometry args={[2.15, 0.012, 12, 180]}/>
      <meshStandardMaterial color="#d63830" metalness={0.9} roughness={0.2} emissive="#7f1712" emissiveIntensity={0.3}/>
    </mesh>
    <mesh rotation={[0.28, 0.62, -0.42]}>
      <torusGeometry args={[2.48, 0.008, 10, 180]}/>
      <meshStandardMaterial color="#f1efea" metalness={0.85} roughness={0.24} emissive="#77716d" emissiveIntensity={0.12}/>
    </mesh>
    <mesh rotation={[-0.5, 0.25, 0.84]}>
      <torusGeometry args={[1.76, 0.006, 8, 180]}/>
      <meshStandardMaterial color="#d63830" metalness={0.78} roughness={0.25} emissive="#751510" emissiveIntensity={0.18}/>
    </mesh>
    <Float speed={reducedMotion ? 0 : 0.7} rotationIntensity={reducedMotion ? 0 : 0.08} floatIntensity={reducedMotion ? 0 : 0.18}>
      <IdentityCore/>
    </Float>
    <Sparkles count={70} scale={[6.6, 6.6, 3]} size={1.25} speed={reducedMotion ? 0 : 0.16} opacity={0.42} color="#eeeae5"/>
  </group>;
}

export default function PortalScene() {
  const reducedMotion = useReducedMotion();
  return <Canvas camera={{ position: [0, 0, 7.2], fov: 40 }} dpr={[1, 1.25]} frameloop={reducedMotion ? "demand" : "always"} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }} fallback={<div className="portal-3d-fallback" aria-hidden="true"><span/></div>}>
    <ambientLight intensity={0.42}/>
    <directionalLight position={[4, 5, 5]} intensity={2.2} color="#f2f0ec"/>
    <pointLight position={[-3, -1, 2]} intensity={13} distance={8} color="#d63830"/>
    <pointLight position={[2, 3, -2]} intensity={9} distance={7} color="#eee8e2"/>
    <PortalContents/>
  </Canvas>;
}
