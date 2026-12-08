"use client";

import { Float, MeshDistortMaterial, PointMaterial, Points } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { Group, Mesh, PointLight } from "three";
import { MathUtils } from "three";
import { seededRandom } from "@/lib/utils";

type Props = {
  quality: "low" | "high";
};

/** Posiciones de partículas en una cáscara esférica (determinísticas). */
function useShellParticles(count: number, inner: number, outer: number) {
  return useMemo(() => {
    const rand = seededRandom(1337);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = rand();
      const v = rand();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const r = inner + (outer - inner) * Math.pow(rand(), 1.6);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.82;
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [count, inner, outer]);
}

/**
 * "Núcleo holográfico": esfera de material distorsionado + malla icosaédrica,
 * anillos orbitales y una nube de partículas. Iluminación dinámica con luces
 * de color que orbitan, y rotación que sigue al puntero de forma suave.
 */
export function CoreObject({ quality }: Props) {
  const rig = useRef<Group>(null);
  const shell = useRef<Mesh>(null);
  const ringA = useRef<Mesh>(null);
  const ringB = useRef<Mesh>(null);
  const particles = useRef<Group>(null);
  const lightA = useRef<PointLight>(null);
  const lightB = useRef<PointLight>(null);
  const pointer = useRef({ x: 0, y: 0 });

  const isHigh = quality === "high";
  const positions = useShellParticles(isHigh ? 1100 : 420, 2.1, 3.4);

  // Puntero global (el canvas queda detrás del texto, así que escuchamos en window).
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const d = Math.min(delta, 0.05);

    if (rig.current) {
      rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, pointer.current.x * 0.45, 2.2, d);
      rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, pointer.current.y * 0.3, 2.2, d);
    }
    if (shell.current) {
      shell.current.rotation.y += d * 0.12;
      shell.current.rotation.x += d * 0.05;
    }
    if (ringA.current) ringA.current.rotation.z += d * 0.25;
    if (ringB.current) ringB.current.rotation.z -= d * 0.18;
    if (particles.current) particles.current.rotation.y -= d * 0.03;

    // Luces que orbitan → iluminación dinámica.
    if (lightA.current) {
      lightA.current.position.set(Math.cos(t * 0.6) * 4, Math.sin(t * 0.4) * 2.2, Math.sin(t * 0.6) * 4);
    }
    if (lightB.current) {
      lightB.current.position.set(Math.cos(t * 0.5 + Math.PI) * 4, Math.cos(t * 0.3) * 2.5, Math.sin(t * 0.5 + Math.PI) * 4);
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#8fb2ff", "#1a0f3d", 0.9]} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#c9d6ff" />
      <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#22d3ee" />
      <pointLight ref={lightA} intensity={40} distance={12} color="#4f7cff" />
      <pointLight ref={lightB} intensity={34} distance={12} color="#a78bfa" />
      <pointLight position={[0, -3, 2]} intensity={14} distance={8} color="#22d3ee" />

      <group ref={rig}>
        <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
          {/* Núcleo */}
          <mesh>
            <sphereGeometry args={[1, isHigh ? 128 : 64, isHigh ? 128 : 64]} />
            <MeshDistortMaterial
              color="#4b63ff"
              emissive="#2a1a7a"
              emissiveIntensity={0.45}
              roughness={0.22}
              metalness={0.15}
              clearcoat={1}
              clearcoatRoughness={0.15}
              iridescence={1}
              iridescenceIOR={1.35}
              iridescenceThicknessRange={[120, 680]}
              distort={0.34}
              speed={1.6}
            />
          </mesh>

          {/* Malla icosaédrica */}
          <mesh ref={shell} scale={1.55}>
            <icosahedronGeometry args={[1, 1]} />
            <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.14} />
          </mesh>

          {/* Anillos orbitales */}
          <mesh ref={ringA} rotation={[Math.PI / 2.4, 0.2, 0]}>
            <torusGeometry args={[2.05, 0.006, 8, 160]} />
            <meshBasicMaterial color="#4f7cff" transparent opacity={0.7} />
          </mesh>
          <mesh ref={ringB} rotation={[Math.PI / 1.7, -0.5, 0.4]}>
            <torusGeometry args={[2.35, 0.004, 8, 160]} />
            <meshBasicMaterial color="#8b5cf6" transparent opacity={0.55} />
          </mesh>
        </Float>

        {/* Partículas */}
        <group ref={particles}>
          <Points positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
              transparent
              color="#9fdcff"
              size={isHigh ? 0.022 : 0.03}
              sizeAttenuation
              depthWrite={false}
              opacity={0.75}
            />
          </Points>
        </group>
      </group>
    </>
  );
}
