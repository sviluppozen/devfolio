
import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

const Core = ({ isDark }: { isDark: boolean }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);
  
  const Group = 'group' as any;
  const Mesh = 'mesh' as any;
  const TorusKnotGeometry = 'torusKnotGeometry' as any;
  const MeshStandardMaterial = 'meshStandardMaterial' as any;
  const AmbientLight = 'ambientLight' as any;
  const PointLight = 'pointLight' as any;
  const SpotLight = 'spotLight' as any;

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.4;
    meshRef.current.rotation.y = time * 0.3;
    
    // Smooth interaction with pointer
    const targetX = state.pointer.x * 0.5;
    const targetY = state.pointer.y * 0.5;
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.1;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.1;

    if (glowRef.current) {
      glowRef.current.scale.setScalar(1.2 + Math.sin(time * 2) * 0.1);
    }
  });

  const accentColor = isDark ? "#E1306C" : "#ee2a7b";

  return (
    <Group>
      <Float speed={4} rotationIntensity={0.5} floatIntensity={1}>
        {/* Wireframe Core */}
        <Mesh ref={meshRef}>
          <TorusKnotGeometry args={[1, 0.3, 128, 32]} />
          <MeshStandardMaterial 
            color={accentColor} 
            wireframe 
            transparent 
            opacity={0.6} 
            emissive={accentColor}
            emissiveIntensity={2}
          />
        </Mesh>
        
        {/* Inner Pulsing Sphere */}
        <Sphere ref={glowRef} args={[0.6, 32, 32]}>
          <MeshDistortMaterial
            color={accentColor}
            speed={2}
            distort={0.5}
            radius={0.6}
            emissive={accentColor}
            emissiveIntensity={0.5}
          />
        </Sphere>
      </Float>
      
      <AmbientLight intensity={0.5} />
      <PointLight position={[10, 10, 10]} intensity={2} color={accentColor} />
      <SpotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={2} color={accentColor} />
    </Group>
  );
};

export const Avatar3D: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  return (
    <div className="w-full h-full bg-neutral-900/10">
      <Suspense fallback={null}>
        <Canvas camera={{ position: [0, 0, 5], fov: 40 }} gl={{ antialias: true }}>
          <Core isDark={isDark} />
        </Canvas>
      </Suspense>
    </div>
  );
};
