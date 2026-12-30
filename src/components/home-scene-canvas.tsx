"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const CYAN = "#5ee7ee";
const MAGENTA = "#e056c8";

const gridVertex = /* glsl */ `
  varying vec3 vWorld;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const gridFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uCyan;
  uniform vec3 uMagenta;
  varying vec3 vWorld;

  void main() {
    vec2 p = vWorld.xz;
    p.y += uTime * 1.15;
    vec2 scaled = p * 0.42;
    vec2 grid = abs(fract(scaled - 0.5) - 0.5) / max(fwidth(scaled), vec2(0.0001));
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);
    float horizon = smoothstep(26.0, 3.5, length(vWorld.xz));
    float pulse = step(0.86, fract(p.x * 0.08 + p.y * 0.05 + uTime * 0.04));
    vec3 color = mix(uCyan, uMagenta, pulse * 0.85);
    float alpha = line * horizon * 0.62;
    gl_FragColor = vec4(color, alpha);
  }
`;

type SceneFlags = {
  reducedMotion: boolean;
  compact: boolean;
  visible: boolean;
};

function useSceneFlags(): SceneFlags {
  const [flags, setFlags] = useState<SceneFlags>(() => ({
    reducedMotion:
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    compact: typeof window !== "undefined" && window.innerWidth < 768,
    visible: typeof document === "undefined" || document.visibilityState === "visible",
  }));

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setFlags({
        reducedMotion: motion.matches,
        compact: window.innerWidth < 768,
        visible: document.visibilityState === "visible",
      });
    };

    sync();
    motion.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      motion.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return flags;
}

function seededUnit(index: number) {
  const value = Math.sin(index * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function CameraRig({
  reducedMotion,
  compact,
}: {
  reducedMotion: boolean;
  compact: boolean;
}) {
  const getThree = useThree((state) => state.get);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion || compact) {
      pointer.current = { x: 0, y: 0 };
      return;
    }

    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [compact, reducedMotion]);

  useFrame((_, delta) => {
    const camera = getThree().camera;
    const targetX = reducedMotion || compact ? 0 : pointer.current.x * 0.45;
    const targetY = 1.85 + (reducedMotion || compact ? 0 : pointer.current.y * -0.18);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetX, 2.4, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetY, 2.4, delta);
    camera.lookAt(0.4, 0.2, -2);
  });

  return null;
}

function NeonGrid({ reducedMotion }: { reducedMotion: boolean }) {
  const material = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCyan: { value: new THREE.Color(CYAN) },
      uMagenta: { value: new THREE.Color(MAGENTA) },
    }),
    [],
  );

  useFrame((_, delta) => {
    if (!material.current || reducedMotion) {
      return;
    }
    material.current.uniforms.uTime.value += delta;
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.35, -4]}>
      <planeGeometry args={[72, 72, 1, 1]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={gridVertex}
        fragmentShader={gridFragment}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function Dust({ count, reducedMotion }: { count: number; reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const data = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (seededUnit(i + 1) - 0.5) * 36;
      data[i * 3 + 1] = seededUnit(i + 101) * 10 - 1.2;
      data[i * 3 + 2] = (seededUnit(i + 211) - 0.5) * 36;
    }
    return data;
  }, [count]);

  useFrame((_, delta) => {
    if (!points.current || reducedMotion) {
      return;
    }
    points.current.rotation.y += delta * 0.018;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color={CYAN}
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
      />
    </points>
  );
}

function SignalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) {
      return;
    }
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
    group.current.position.y = 1.15 + Math.sin(state.clock.elapsedTime * 0.7) * 0.12;
  });

  return (
    <group ref={group} position={[3.85, 1.2, -3.4]}>
      <mesh>
        <icosahedronGeometry args={[1.15, 1]} />
        <meshBasicMaterial color={CYAN} wireframe transparent opacity={0.7} />
      </mesh>
      <mesh rotation={[0.6, 0.2, 0.4]}>
        <torusGeometry args={[1.72, 0.012, 8, 64]} />
        <meshBasicMaterial color={MAGENTA} transparent opacity={0.8} />
      </mesh>
      <mesh rotation={[1.2, -0.4, 0.1]}>
        <torusGeometry args={[2.05, 0.008, 8, 64]} />
        <meshBasicMaterial color={CYAN} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function Scene({ reducedMotion, compact }: { reducedMotion: boolean; compact: boolean }) {
  return (
    <>
      <CameraRig reducedMotion={reducedMotion} compact={compact} />
      <NeonGrid reducedMotion={reducedMotion} />
      <Dust count={compact ? 90 : 180} reducedMotion={reducedMotion} />
      {compact ? null : <SignalCore reducedMotion={reducedMotion} />}
    </>
  );
}

export function HomeSceneCanvas() {
  const { reducedMotion, compact, visible } = useSceneFlags();
  const frameloop = !visible ? "never" : reducedMotion ? "demand" : "always";

  return (
    <Canvas
      dpr={compact ? [1, 1.2] : [1, 1.5]}
      frameloop={frameloop}
      camera={{ fov: 48, near: 0.1, far: 60, position: [0, 1.85, 7.4] }}
      gl={{
        antialias: !compact,
        alpha: true,
        powerPreference: "low-power",
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
      fallback={null}
    >
      <Scene reducedMotion={reducedMotion} compact={compact} />
    </Canvas>
  );
}
