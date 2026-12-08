"use client";

import { ContactShadows, Float, PointMaterial, Points, RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  CanvasTexture,
  Color,
  DoubleSide,
  type Group,
  type InstancedMesh,
  MathUtils,
  Object3D,
  type PointLight,
  RepeatWrapping,
  SRGBColorSpace,
} from "three";
import { CodeScreen } from "@/components/3d/codeScreen";
import { seededRandom } from "@/lib/utils";

type Props = { quality: "low" | "high" };

const KEY_COLS = 15;
const KEY_ROWS = 5;

/** Crea una textura a partir de un dibujo en canvas. */
function canvasTexture(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function useTextures() {
  return useMemo(() => {
    const rgb = canvasTexture(512, 8, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 512, 0);
      ["#4f7cff", "#8b5cf6", "#22d3ee", "#4f7cff"].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 8);
    });
    rgb.wrapS = RepeatWrapping;

    const glow = canvasTexture(256, 256, (ctx) => {
      const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
      g.addColorStop(0, "rgba(110,140,255,0.9)");
      g.addColorStop(0.45, "rgba(139,92,246,0.35)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    });

    const underglow = canvasTexture(512, 128, (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 512, 0);
      ["#4f7cff", "#8b5cf6", "#22d3ee", "#8b5cf6", "#4f7cff"].forEach((c, i, a) => g.addColorStop(i / (a.length - 1), c));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 512, 128);
      const fade = ctx.createRadialGradient(256, 64, 10, 256, 64, 260);
      fade.addColorStop(0, "rgba(0,0,0,0)");
      fade.addColorStop(1, "rgba(0,0,0,1)");
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 512, 128);
    });
    underglow.wrapS = RepeatWrapping;

    const chart = canvasTexture(320, 220, (ctx) => {
      ctx.strokeStyle = "rgba(34,211,238,0.9)";
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, 316, 216);
      ctx.fillStyle = "rgba(34,211,238,0.12)";
      ctx.fillRect(2, 2, 316, 216);
      ctx.font = "bold 18px monospace";
      ctx.fillStyle = "#a5f3fc";
      ctx.fillText("ventas.forecast()", 16, 32);
      [40, 70, 55, 95, 80, 120, 105, 150].forEach((h, i) => {
        ctx.fillStyle = i === 7 ? "#22d3ee" : "rgba(130,170,255,0.75)";
        ctx.fillRect(20 + i * 36, 200 - h, 22, h);
      });
    });

    const terminal = canvasTexture(320, 200, (ctx) => {
      ctx.strokeStyle = "rgba(139,92,246,0.95)";
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, 316, 196);
      ctx.fillStyle = "rgba(139,92,246,0.14)";
      ctx.fillRect(2, 2, 316, 196);
      ctx.font = "17px monospace";
      const lines: [string, string][] = [
        ["$ npm run build", "#e9d5ff"],
        ["✓ Compiled", "#86efac"],
        ["✓ Tests passed", "#86efac"],
        ["✓ Deploy ready", "#67e8f9"],
      ];
      lines.forEach(([t, c], i) => {
        ctx.fillStyle = c;
        ctx.fillText(t, 18, 42 + i * 40);
      });
    });

    return {
      rgb,
      glow,
      underglow,
      chart,
      terminal,
      /** Desplaza los degradados RGB (efecto de luz que recorre el teclado). */
      animate(t: number) {
        underglow.offset.x = (t * 0.06) % 1;
        rgb.offset.x = (t * 0.08) % 1;
      },
      dispose() {
        [rgb, glow, underglow, chart, terminal].forEach((tex) => tex.dispose());
      },
    };
  }, []);
}

function useParticles(count: number) {
  return useMemo(() => {
    const rand = seededRandom(2024);
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 9;
      positions[i * 3 + 1] = (rand() - 0.5) * 5.5 + 0.2;
      positions[i * 3 + 2] = (rand() - 0.5) * 5 - 0.5;
    }
    return positions;
  }, [count]);
}

/**
 * Computadora de escritorio futurista: monitor con código escribiéndose,
 * teclado con retroiluminación RGB, paneles holográficos, partículas e iluminación dinámica.
 */
export function ComputerScene({ quality }: Props) {
  const isHigh = quality === "high";
  const rig = useRef<Group>(null);
  const keys = useRef<InstancedMesh>(null);
  const lightA = useRef<PointLight>(null);
  const lightB = useRef<PointLight>(null);
  const particles = useRef<Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const textures = useTextures();
  const positions = useParticles(isHigh ? 260 : 110);
  const viewportWidth = useThree((s) => s.viewport.width);
  const scale = Math.min(1, viewportWidth / 6.2);

  // Pantalla de código (textura dinámica)
  const screen = useMemo(() => {
    const code = new CodeScreen();
    const texture = new CanvasTexture(code.canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 4;
    return {
      code,
      texture,
      /** Avanza la escritura y sube la textura solo si cambió. */
      tick(delta: number) {
        if (code.update(delta)) texture.needsUpdate = true;
      },
    };
  }, []);

  // Redibujar cuando cargue la fuente monoespaciada.
  useEffect(() => {
    if (typeof document === "undefined" || !document.fonts) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) screen.code.invalidate();
    });
    return () => {
      cancelled = true;
    };
  }, [screen]);

  // Liberar recursos de GPU al desmontar.
  useEffect(() => {
    return () => {
      screen.texture.dispose();
      textures.dispose();
    };
  }, [screen, textures]);

  // Teclas: posiciones y colores por instancia.
  useEffect(() => {
    const mesh = keys.current;
    if (!mesh) return;
    const dummy = new Object3D();
    const color = new Color();
    const palette = [new Color("#4f7cff"), new Color("#8b5cf6"), new Color("#22d3ee")];
    let i = 0;
    for (let r = 0; r < KEY_ROWS; r++) {
      for (let c = 0; c < KEY_COLS; c++) {
        const isSpace = r === KEY_ROWS - 1 && c > 3 && c < 11;
        if (isSpace && c !== 7) {
          dummy.scale.set(0, 0, 0);
        } else {
          dummy.scale.set(isSpace ? 7 : 1, 1, 1);
        }
        dummy.position.set(-1.2 + c * 0.172, 0, -0.34 + r * 0.17);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
        const t = c / (KEY_COLS - 1);
        const from = palette[Math.min(1, Math.floor(t * 2))];
        const to = palette[Math.min(2, Math.floor(t * 2) + 1)];
        color.copy(from).lerp(to, (t * 2) % 1).multiplyScalar(0.55);
        mesh.setColorAt(i, color);
        i++;
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    // El atributo de color por instancia se crea recién ahora: recompilar el material.
    const material = mesh.material;
    if (!Array.isArray(material)) material.needsUpdate = true;
  }, []);

  // Puntero global (el canvas está detrás del texto).
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    screen.tick(d);

    if (rig.current) {
      rig.current.rotation.y = MathUtils.damp(rig.current.rotation.y, -0.38 + pointer.current.x * 0.22, 2, d);
      rig.current.rotation.x = MathUtils.damp(rig.current.rotation.x, 0.06 + pointer.current.y * 0.08, 2, d);
    }

    textures.animate(t);

    if (lightA.current) lightA.current.position.set(Math.cos(t * 0.5) * 4, 2 + Math.sin(t * 0.7) * 0.8, Math.sin(t * 0.5) * 3 + 1);
    if (lightB.current) lightB.current.position.set(Math.cos(t * 0.4 + Math.PI) * 4, 0.5, Math.sin(t * 0.4 + Math.PI) * 3);
    if (particles.current) particles.current.rotation.y = t * 0.02;
  });

  return (
    <>
      <ambientLight intensity={0.35} />
      <hemisphereLight args={["#8fb2ff", "#120b2e", 0.7]} />
      <directionalLight position={[-3, 4, 5]} intensity={1.2} color="#dbe4ff" />
      <directionalLight position={[4, 1, -4]} intensity={1.4} color="#22d3ee" />
      <pointLight ref={lightA} intensity={22} distance={12} color="#4f7cff" />
      <pointLight ref={lightB} intensity={18} distance={12} color="#8b5cf6" />
      {/* Luz que emite la pantalla sobre el teclado */}
      <pointLight position={[0, 0.2, 1.6]} intensity={6} distance={5} color="#7c9cff" />

      <group scale={scale}>
        <group ref={rig} rotation={[0.06, -0.38, 0]}>
          <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.45} floatingRange={[-0.08, 0.08]}>
            {/* Halo detrás del monitor */}
            <mesh position={[0, 0.5, -0.6]}>
              <planeGeometry args={[7, 4.6]} />
              <meshBasicMaterial map={textures.glow} transparent blending={AdditiveBlending} depthWrite={false} opacity={0.8} />
            </mesh>

            {/* Monitor */}
            <RoundedBox args={[3.4, 2.1, 0.12]} radius={0.06} smoothness={4} position={[0, 0.5, 0]}>
              <meshStandardMaterial color="#0b0e1b" metalness={0.85} roughness={0.28} />
            </RoundedBox>
            <mesh position={[0, 0.52, 0.0615]}>
              <planeGeometry args={[3.24, 1.96]} />
              <meshBasicMaterial map={screen.texture} toneMapped={false} />
            </mesh>
            {/* Reflejo del vidrio */}
            <mesh position={[0, 0.52, 0.063]}>
              <planeGeometry args={[3.24, 1.96]} />
              <meshStandardMaterial color="#ffffff" transparent opacity={0.05} metalness={1} roughness={0.05} />
            </mesh>
            {/* Línea de luz inferior */}
            <mesh position={[0, -0.51, 0.062]}>
              <planeGeometry args={[3.0, 0.012]} />
              <meshBasicMaterial map={textures.rgb} toneMapped={false} />
            </mesh>
            {/* Borde holográfico */}
            <mesh position={[0, 0.5, 0.061]}>
              <planeGeometry args={[3.42, 2.12]} />
              <meshBasicMaterial color="#4f7cff" transparent opacity={0.08} side={DoubleSide} />
            </mesh>

            {/* Soporte y base */}
            <RoundedBox args={[0.3, 0.95, 0.1]} radius={0.04} smoothness={3} position={[0, -0.92, -0.2]} rotation={[-0.12, 0, 0]}>
              <meshStandardMaterial color="#141a30" metalness={0.9} roughness={0.25} />
            </RoundedBox>
            <RoundedBox args={[1.3, 0.07, 0.75]} radius={0.03} smoothness={3} position={[0, -1.4, -0.12]}>
              <meshStandardMaterial color="#121729" metalness={0.9} roughness={0.3} />
            </RoundedBox>

            {/* Teclado */}
            <group position={[0, -1.42, 1.15]} rotation={[0.05, 0, 0]}>
              <RoundedBox args={[2.75, 0.09, 1.0]} radius={0.04} smoothness={3}>
                <meshStandardMaterial color="#0e1222" metalness={0.8} roughness={0.32} />
              </RoundedBox>
              <instancedMesh ref={keys} args={[undefined, undefined, KEY_COLS * KEY_ROWS]} position={[0, 0.07, 0]}>
                <boxGeometry args={[0.14, 0.05, 0.14]} />
                <meshStandardMaterial metalness={0.3} roughness={0.45} emissive="#1b2350" emissiveIntensity={0.6} />
              </instancedMesh>
              {/* Retroiluminación RGB */}
              <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[3.4, 1.6]} />
                <meshBasicMaterial map={textures.underglow} transparent opacity={0.55} blending={AdditiveBlending} depthWrite={false} toneMapped={false} />
              </mesh>
              <mesh position={[0, 0.0, 0.505]}>
                <planeGeometry args={[2.7, 0.02]} />
                <meshBasicMaterial map={textures.rgb} toneMapped={false} />
              </mesh>
            </group>

            {/* Mouse */}
            <group position={[1.85, -1.38, 1.2]}>
              <mesh rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.45]}>
                <capsuleGeometry args={[0.12, 0.16, 6, 16]} />
                <meshStandardMaterial color="#0e1222" metalness={0.8} roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.06, -0.08]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[0.02, 0.1]} />
                <meshBasicMaterial color="#22d3ee" toneMapped={false} />
              </mesh>
            </group>

            {/* Anillo de plataforma */}
            <mesh position={[0, -1.5, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[2.25, 2.3, 96]} />
              <meshBasicMaterial color="#8b5cf6" transparent opacity={0.55} toneMapped={false} />
            </mesh>
            <mesh position={[0, -1.51, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
              <circleGeometry args={[2.3, 64]} />
              <meshBasicMaterial map={textures.glow} transparent opacity={0.35} blending={AdditiveBlending} depthWrite={false} />
            </mesh>
          </Float>

          {/* Paneles holográficos */}
          <Float speed={1.6} rotationIntensity={0.2} floatIntensity={0.8}>
            <mesh position={[-2.2, 1.15, 0.6]} rotation={[0, 0.45, 0]}>
              <planeGeometry args={[1.1, 0.76]} />
              <meshBasicMaterial map={textures.chart} transparent blending={AdditiveBlending} depthWrite={false} side={DoubleSide} toneMapped={false} />
            </mesh>
          </Float>
          <Float speed={1.4} rotationIntensity={0.2} floatIntensity={0.7}>
            <mesh position={[2.4, -0.15, 0.7]} rotation={[0, -0.5, 0]}>
              <planeGeometry args={[1.05, 0.66]} />
              <meshBasicMaterial map={textures.terminal} transparent blending={AdditiveBlending} depthWrite={false} side={DoubleSide} toneMapped={false} />
            </mesh>
          </Float>
        </group>

        {isHigh && (
          <ContactShadows position={[0, -1.62, 0.3]} scale={9} blur={2.6} far={3} opacity={0.55} resolution={256} color="#000010" />
        )}

        {/* Partículas */}
        <group ref={particles}>
          <Points positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial transparent color="#9fdcff" size={isHigh ? 0.025 : 0.032} sizeAttenuation depthWrite={false} opacity={0.6} />
          </Points>
        </group>
      </group>
    </>
  );
}
