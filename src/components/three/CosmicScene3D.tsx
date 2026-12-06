"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import {
  cosmicPointer,
  ensurePointerTracking,
  getCosmicScrollTelemetry,
} from "@/lib/cosmic-scroll";
import { useMotionEnabled } from "@/lib/motion";

type ChapterWorld = {
  groupPos: [number, number, number];
  camPos: [number, number, number];
  primary: string;
  secondary: string;
  accent: string;
  distort: number;
};

const WORLDS: ChapterWorld[] = [
  {
    // 01 Intro: Warm Terracotta Clay + Sandstone + Periwinkle Cobalt
    groupPos: [2.25, 0.15, -0.8],
    camPos: [0, 0, 6.1],
    primary: "#E58B70",
    secondary: "#C96A50",
    accent: "#7E98CF",
    distort: 0.28,
  },
  {
    // 02 About: Positioned calmly on the lower-left deck flank in soft Celadon Sage
    groupPos: [-2.45, -0.1, -1.65],
    camPos: [0.3, 0.06, 6.35],
    primary: "#8EBAA6",
    secondary: "#6C9984",
    accent: "#D9B17A",
    distort: 0.22,
  },
  {
    // 03 Stack: Powder Slate Cobalt + Soft Ochre
    groupPos: [2.3, -0.25, -1.55],
    camPos: [-0.25, -0.06, 6.55],
    primary: "#8FA8D8",
    secondary: "#6C87BD",
    accent: "#DF9278",
    distort: 0.25,
  },
  {
    // 04 Selected Works: Dusty Rose Quartz + Terracotta Chalk
    groupPos: [-0.6, 0.3, -2.0],
    camPos: [0, 0.18, 6.95],
    primary: "#C495A0",
    secondary: "#9E727D",
    accent: "#CFA57A",
    distort: 0.28,
  },
  {
    // 05 Experience: Warm Travertine Gold + Sandstone
    groupPos: [2.2, 0.25, -1.45],
    camPos: [-0.28, 0.05, 6.35],
    primary: "#DCB179",
    secondary: "#BA8E55",
    accent: "#8FA8D8",
    distort: 0.24,
  },
  {
    // 06 Contact: Warm Terracotta Clay + Periwinkle Cobalt
    groupPos: [0.1, 0.1, -1.35],
    camPos: [0, 0, 5.95],
    primary: "#E58B70",
    secondary: "#8FA8D8",
    accent: "#DCB179",
    distort: 0.26,
  },
];

const STREAK_COUNT = 84;

function sampleWorldByChapterFloat(chapterFloat: number) {
  const maxIndex = WORLDS.length - 1;
  const clamped = Math.max(0, Math.min(maxIndex, chapterFloat));
  const idx = Math.min(maxIndex - 1, Math.floor(clamped));
  const t = clamped - idx;
  return { a: WORLDS[idx], b: WORLDS[idx + 1], t };
}

function createStreakSeeds() {
  const seeds: {
    cos: number;
    sin: number;
    radius: number;
    zOffset: number;
    speed: number;
  }[] = [];

  for (let i = 0; i < STREAK_COUNT; i += 1) {
    const angle = ((i * 137.508) % 360) * (Math.PI / 180);
    const radius = 1.2 + ((i * 29) % 41) * 0.1;
    const zOffset = ((i * 17) % 100) / 100;
    const speed = 0.8 + ((i * 13) % 10) * 0.08;
    seeds.push({
      cos: Math.cos(angle),
      sin: Math.sin(angle),
      radius,
      zOffset,
      speed,
    });
  }

  return seeds;
}

function CosmicWorldRig({ motionOn }: { motionOn: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const lensRingRef = useRef<THREE.Mesh>(null);
  const lensMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const streaksRef = useRef<THREE.LineSegments>(null);
  const streakMatRef = useRef<THREE.LineBasicMaterial>(null);
  const sparklesGroupRef = useRef<THREE.Group>(null);

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const matRef = useRef<any>(null);

  const { invalidate } = useThree();

  const streakSeeds = useMemo(() => createStreakSeeds(), []);
  const streakGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(STREAK_COUNT * 2 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      streakGeometry.dispose();
    };
  }, [streakGeometry]);

  const colors = useMemo(
    () => ({
      primaryA: new THREE.Color(),
      primaryB: new THREE.Color(),
      secondaryA: new THREE.Color(),
      secondaryB: new THREE.Color(),
      accentA: new THREE.Color(),
      accentB: new THREE.Color(),
      blendedPrimary: new THREE.Color("#E58B70"),
      blendedSecondary: new THREE.Color("#C96A50"),
      blendedAccent: new THREE.Color("#7E98CF"),
      targetCamPos: new THREE.Vector3(),
      lookAtTarget: new THREE.Vector3(0, 0, 0),
    }),
    [],
  );

  useEffect(() => {
    invalidate();
  }, [motionOn, invalidate]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const alpha = motionOn ? 1 - Math.exp(-5.5 * dt) : 1;

    const telemetry = getCosmicScrollTelemetry();
    const { a, b, t } = sampleWorldByChapterFloat(telemetry.chapterFloat);

    const [seamPortal, seamVeil, seamLens, seamExp, seamContact] =
      telemetry.seams;

    colors.primaryA.set(a.primary);
    colors.primaryB.set(b.primary);
    colors.blendedPrimary.lerpColors(colors.primaryA, colors.primaryB, t);

    colors.secondaryA.set(a.secondary);
    colors.secondaryB.set(b.secondary);
    colors.blendedSecondary.lerpColors(colors.secondaryA, colors.secondaryB, t);

    colors.accentA.set(a.accent);
    colors.accentB.set(b.accent);
    colors.blendedAccent.lerpColors(colors.accentA, colors.accentB, t);

    const px = motionOn ? cosmicPointer.normX * 0.45 : 0;
    const py = motionOn ? cosmicPointer.normY * 0.3 : 0;

    const portalPushZ = motionOn ? -seamPortal.intensity * 1.35 : 0;
    const veilShiftX = motionOn
      ? (0.5 - seamVeil.progress) * seamVeil.intensity * 0.85
      : 0;
    const orbitPitchY = motionOn
      ? seamExp.intensity * 0.4 + seamContact.intensity * 0.32
      : 0;
    const orbitPitchX = motionOn
      ? Math.sin(seamExp.progress * Math.PI) * 0.24 * seamExp.intensity
      : 0;

    colors.targetCamPos.set(
      THREE.MathUtils.lerp(a.camPos[0], b.camPos[0], t) +
        px +
        veilShiftX +
        orbitPitchX,
      THREE.MathUtils.lerp(a.camPos[1], b.camPos[1], t) + py + orbitPitchY,
      THREE.MathUtils.lerp(a.camPos[2], b.camPos[2], t) + portalPushZ,
    );

    state.camera.position.lerp(colors.targetCamPos, alpha);
    colors.lookAtTarget.set(px * 0.16, py * 0.12, 0);
    state.camera.lookAt(colors.lookAtTarget);

    const group = groupRef.current;
    if (group) {
      const gx = THREE.MathUtils.lerp(a.groupPos[0], b.groupPos[0], t);
      const gy = THREE.MathUtils.lerp(a.groupPos[1], b.groupPos[1], t);
      const gz = THREE.MathUtils.lerp(a.groupPos[2], b.groupPos[2], t);

      const lensZoomZ = motionOn ? seamLens.intensity * 2.1 : 0;
      const targetScale = motionOn ? 1 + seamLens.intensity * 0.42 : 1;

      group.position.x = THREE.MathUtils.lerp(
        group.position.x,
        gx - seamLens.intensity * 0.35,
        alpha,
      );
      group.position.y = THREE.MathUtils.lerp(group.position.y, gy, alpha);
      group.position.z = THREE.MathUtils.lerp(
        group.position.z,
        gz + lensZoomZ,
        alpha,
      );

      const nextScale = THREE.MathUtils.lerp(group.scale.x, targetScale, alpha);
      group.scale.setScalar(nextScale);

      if (motionOn) {
        group.rotation.y = THREE.MathUtils.lerp(
          group.rotation.y,
          state.clock.elapsedTime * 0.14 +
            cosmicPointer.normX * 0.32 +
            seamExp.intensity * 0.42,
          alpha,
        );
        group.rotation.x = THREE.MathUtils.lerp(
          group.rotation.x,
          cosmicPointer.normY * 0.24 +
            Math.sin(state.clock.elapsedTime * 0.28) * 0.08 +
            seamVeil.intensity * 0.26,
          alpha,
        );
      }
    }

    if (ringARef.current && motionOn) {
      ringARef.current.rotation.z += dt * (0.1 + seamPortal.intensity * 0.45);
      ringARef.current.rotation.x =
        Math.PI / 2.6 + cosmicPointer.normY * 0.14 + seamVeil.intensity * 0.25;
    }
    if (ringBRef.current && motionOn) {
      ringBRef.current.rotation.z -= dt * (0.08 + seamLens.intensity * 0.42);
    }

    if (lensRingRef.current && lensMatRef.current) {
      const activeLens = motionOn && seamLens.intensity > 0.01;
      lensRingRef.current.visible = activeLens;
      if (activeLens) {
        const s = 0.65 + seamLens.progress * 2.25;
        lensRingRef.current.scale.setScalar(s);
        lensRingRef.current.rotation.x = seamLens.progress * 0.55;
        lensRingRef.current.rotation.y = -seamLens.progress * 0.45;
        lensMatRef.current.opacity = seamLens.intensity * 0.72;
      }
    }

    if (streaksRef.current && streakMatRef.current) {
      const warpIntensity = motionOn ? seamPortal.intensity : 0;
      const showWarp = warpIntensity > 0.01;
      streaksRef.current.visible = showWarp;

      if (showWarp) {
        const posAttr = streakGeometry.getAttribute(
          "position",
        ) as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const streakLen = 0.45 + warpIntensity * 2.6;
        const elapsed = state.clock.elapsedTime;

        for (let i = 0; i < STREAK_COUNT; i += 1) {
          const seed = streakSeeds[i];
          const zProgress =
            (seed.zOffset +
              elapsed * 1.35 * seed.speed +
              seamPortal.progress * 2.6) %
            1;
          const zHead = -13 + zProgress * 17.5;
          const zTail = zHead - streakLen;
          const radialSpread = seed.radius * (0.85 + zProgress * 0.35);

          const x = seed.cos * radialSpread;
          const y = seed.sin * radialSpread;

          const base = i * 6;
          arr[base] = x;
          arr[base + 1] = y;
          arr[base + 2] = zTail;
          arr[base + 3] = x;
          arr[base + 4] = y;
          arr[base + 5] = zHead;
        }

        posAttr.needsUpdate = true;
        streakMatRef.current.opacity = warpIntensity * 0.68;
      }
    }

    if (sparklesGroupRef.current && motionOn) {
      sparklesGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        sparklesGroupRef.current.rotation.y,
        -cosmicPointer.normX * 0.14,
        alpha,
      );
      sparklesGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        sparklesGroupRef.current.rotation.x,
        cosmicPointer.normY * 0.1,
        alpha,
      );
      sparklesGroupRef.current.position.y = THREE.MathUtils.lerp(
        sparklesGroupRef.current.position.y,
        (0.5 - telemetry.globalProgress) * 1.65,
        alpha,
      );
      const flareScale =
        1 + seamLens.intensity * 0.22 + seamPortal.intensity * 0.15;
      sparklesGroupRef.current.scale.setScalar(flareScale);
    }

    if (matRef.current) {
      matRef.current.color.lerp(colors.blendedPrimary, alpha);
      matRef.current.emissive.lerp(colors.blendedSecondary, alpha);
      matRef.current.distort = motionOn
        ? THREE.MathUtils.lerp(
            matRef.current.distort,
            THREE.MathUtils.lerp(a.distort, b.distort, t) +
              seamLens.intensity * 0.14,
            alpha,
          )
        : 0.16;
    }

    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(colors.blendedPrimary, alpha);
    }
    if (fillLightRef.current) {
      fillLightRef.current.color.lerp(colors.blendedAccent, alpha);
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(colors.blendedSecondary, alpha);
    }
  });

  return (
    <>
      <ambientLight intensity={1.8} color="#fffcf6" />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.75}
        color="#fffaf0"
      />
      <directionalLight
        ref={keyLightRef}
        position={[-5, 3, 4]}
        intensity={1.25}
        color="#E58B70"
      />
      <pointLight
        ref={fillLightRef}
        position={[5, -3, 3]}
        intensity={14}
        distance={20}
        decay={1.5}
        color="#7E98CF"
      />
      <pointLight
        ref={rimLightRef}
        position={[0, -4, -4]}
        intensity={10}
        distance={18}
        decay={1.5}
        color="#C96A50"
      />

      <group ref={groupRef} position={[2.25, 0.15, -0.8]}>
        <mesh>
          <sphereGeometry args={[1.38, 64, 64]} />
          <MeshDistortMaterial
            ref={matRef}
            color="#E58B70"
            emissive="#C96A50"
            emissiveIntensity={0.08}
            roughness={0.46}
            metalness={0.14}
            distort={0.28}
            speed={motionOn ? 1.45 : 0}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.08, 0.01, 16, 120]} />
          <meshStandardMaterial
            color="#5c5750"
            metalness={0.55}
            roughness={0.4}
            transparent
            opacity={0.38}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.4, 0.2]}>
          <torusGeometry args={[2.46, 0.008, 16, 120]} />
          <meshStandardMaterial
            color="#b87c38"
            metalness={0.55}
            roughness={0.38}
            transparent
            opacity={0.36}
          />
        </mesh>

        <mesh ref={lensRingRef} visible={false}>
          <torusGeometry args={[1.72, 0.022, 16, 128]} />
          <meshBasicMaterial
            ref={lensMatRef}
            color="#173F9D"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      </group>

      <lineSegments ref={streaksRef} geometry={streakGeometry} visible={false}>
        <lineBasicMaterial
          ref={streakMatRef}
          color="#173F9D"
          transparent
          opacity={0}
          depthWrite={false}
        />
      </lineSegments>

      <group ref={sparklesGroupRef}>
        <Sparkles
          count={64}
          scale={[13, 8, 7]}
          size={1.7}
          speed={motionOn ? 0.32 : 0}
          opacity={0.3}
          color="#4a4742"
        />
      </group>
    </>
  );
}

export default function CosmicScene3D() {
  const motionOn = useMotionEnabled();
  const [tabVisible, setTabVisible] = useState(true);
  const [webglReady, setWebglReady] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const testCanvas = document.createElement("canvas");
      return Boolean(
        testCanvas.getContext("webgl2") || testCanvas.getContext("webgl"),
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    ensurePointerTracking();

    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  if (!webglReady) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={motionOn && tabVisible ? "always" : "demand"}
        camera={{ position: [0, 0, 6.1], fov: 45 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true,
        }}
        onCreated={({ gl }) => {
          const handleContextLost = (event: Event) => {
            event.preventDefault();
            setWebglReady(false);
          };
          gl.domElement.addEventListener("webglcontextlost", handleContextLost);
        }}
      >
        <CosmicWorldRig motionOn={motionOn} />
      </Canvas>
    </div>
  );
}
