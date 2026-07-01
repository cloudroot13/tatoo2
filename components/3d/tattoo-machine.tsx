"use client";

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, MeshTransmissionMaterial, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

function TattooMachine({ scrollProgress }: { scrollProgress: number }) {
  const meshRef = useRef<THREE.Group>(null);
  const { mouse } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;

    // Smooth mouse following
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      mouse.x * 0.5 + scrollProgress * Math.PI * 2,
      0.05
    );
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      mouse.y * 0.3,
      0.05
    );

    // Scroll-based zoom
    const scale = 1 - scrollProgress * 0.3;
    meshRef.current.scale.setScalar(scale);
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <group ref={meshRef}>
        {/* Machine body */}
        <group position={[0, 0, 0]}>
          {/* Main body cylinder */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.15, 0.12, 0.8, 32]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>

          {/* Grip section */}
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 0.3, 32]} />
            <meshStandardMaterial
              color="#0a0a0a"
              metalness={0.95}
              roughness={0.05}
            />
          </mesh>

          {/* Needle housing */}
          <mesh position={[0, -0.5, 0]}>
            <cylinderGeometry args={[0.06, 0.04, 0.4, 32]} />
            <meshStandardMaterial
              color="#2a2a2a"
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>

          {/* Needle tip */}
          <mesh position={[0, -0.75, 0]}>
            <coneGeometry args={[0.02, 0.15, 16]} />
            <meshStandardMaterial
              color="#c0c0c0"
              metalness={1}
              roughness={0}
            />
          </mesh>

          {/* Ring detail */}
          <mesh position={[0, 0.1, 0]}>
            <torusGeometry args={[0.16, 0.02, 16, 32]} />
            <meshStandardMaterial
              color="#c9a962"
              metalness={1}
              roughness={0.2}
            />
          </mesh>

          {/* Top cap */}
          <mesh position={[0, 0.9, 0]}>
            <sphereGeometry args={[0.1, 32, 32]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>

          {/* Decorative rings */}
          {[0.25, -0.1, -0.3].map((y, i) => (
            <mesh key={i} position={[0, y, 0]}>
              <torusGeometry args={[0.13, 0.008, 16, 32]} />
              <meshStandardMaterial
                color="#888"
                metalness={0.95}
                roughness={0.1}
              />
            </mesh>
          ))}

          {/* Side pipe */}
          <mesh position={[0.2, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.03, 0.03, 0.3, 16]} />
            <meshStandardMaterial
              color="#333"
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>

          {/* Front adjustment knob */}
          <mesh position={[0, -0.2, 0.15]}>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial
              color="#444"
              metalness={0.9}
              roughness={0.15}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 500;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3 + Math.random() * 4;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    particlesRef.current.rotation.x = state.clock.elapsedTime * 0.03;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#ffffff"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

function SmokePlane() {
  const meshRef = useRef<THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.material.opacity = 0.02 + Math.sin(state.clock.elapsedTime * 0.5) * 0.01;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -3]}>
      <planeGeometry args={[20, 20]} />
      <meshBasicMaterial
        color="#ffffff"
        transparent
        opacity={0.02}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export default function TattooMachineScene({ scrollProgress }: { scrollProgress: number }) {
  const [webglAvailable, setWebglAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let available = true;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        available = false;
      } else {
        // Log some useful GL parameters for diagnostics
        try {
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          const version = gl.getParameter(gl.VERSION);
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          const vendor = gl.getParameter(gl.VENDOR);
          // eslint-disable-next-line no-console
          console.info('WebGL available:', { version, vendor });
        } catch (err) {
          // eslint-disable-next-line no-console
          console.info('WebGL available but could not read parameters');
        }
      }
    } catch (e) {
      available = false;
    }
    // eslint-disable-next-line no-console
    console.log('WebGL availability check result:', available);
    setWebglAvailable(available);
  }, []);

  if (webglAvailable === false) {
    return (
      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
        <div className="text-white/80">
          <h3 className="text-xl font-medium mb-2">WebGL not available</h3>
          <p className="text-sm">Your browser or environment cannot create a WebGL context. Try enabling hardware acceleration or use a different browser (Chrome/Firefox/Edge).</p>
        </div>
      </div>
    );
  }

  if (webglAvailable === null) return null;
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        {/* Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight
          position={[5, 5, 5]}
          angle={0.3}
          penumbra={1}
          intensity={2}
          color="#ffffff"
        />
        <spotLight
          position={[-5, 3, 3]}
          angle={0.4}
          penumbra={1}
          intensity={1}
          color="#c9a962"
        />
        <pointLight position={[0, -5, 2]} intensity={0.5} color="#444" />

        {/* Environment */}
        <Environment preset="city" />

        {/* Scene elements */}
        <TattooMachine scrollProgress={scrollProgress} />
        <Particles />
        <SmokePlane />

        {/* Fog effect */}
        <fog attach="fog" args={['#000', 5, 15]} />
      </Canvas>
    </div>
  );
}
