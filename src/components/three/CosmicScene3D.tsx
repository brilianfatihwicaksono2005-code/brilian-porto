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
};

const WORLDS: ChapterWorld[] = [
  {
    // 01 Intro: Gargantua Accretion Core
    groupPos: [2.25, 0.12, -0.85],
    camPos: [0, 0, 6.1],
    primary: "#E58B70",
    secondary: "#C96A50",
    accent: "#7E98CF",
  },
  {
    // 02 About: Monolith Faceted Prism
    groupPos: [-2.45, -0.1, -1.65],
    camPos: [0.3, 0.06, 6.35],
    primary: "#8EBAA6",
    secondary: "#6C9984",
    accent: "#D9B17A",
  },
  {
    // 03 Stack: TARS & Tesseract Hypercube
    groupPos: [2.3, -0.22, -1.55],
    camPos: [-0.25, -0.06, 6.55],
    primary: "#8FA8D8",
    secondary: "#6C87BD",
    accent: "#DF9278",
  },
  {
    // 04 Selected Works: Torus Knot Sculpture
    groupPos: [-0.6, 0.28, -2.0],
    camPos: [0, 0.18, 6.95],
    primary: "#C495A0",
    secondary: "#9E727D",
    accent: "#CFA57A",
  },
  {
    // 05 Experience: Gravitational Orrery
    groupPos: [2.2, 0.22, -1.45],
    camPos: [-0.28, 0.05, 6.35],
    primary: "#DCB179",
    secondary: "#BA8E55",
    accent: "#8FA8D8",
  },
  {
    // 06 Contact: Endurance Ring Spacecraft
    groupPos: [0.1, 0.08, -1.35],
    camPos: [0, 0, 5.95],
    primary: "#E58B70",
    secondary: "#8FA8D8",
    accent: "#DCB179",
  },
];

const STREAK_COUNT = 84;
const STAR_COUNT = 280;
const ENDURANCE_MODULES = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * Math.PI * 2;
  return {
    key: i,
    x: Math.cos(angle) * 1.65,
    y: Math.sin(angle) * 1.65,
    angle,
  };
});

function sampleWorldByChapterFloat(chapterFloat: number) {
  const maxIndex = WORLDS.length - 1;
  const clamped = Math.max(0, Math.min(maxIndex, chapterFloat));
  const idx = Math.min(maxIndex - 1, Math.floor(clamped));
  const t = clamped - idx;
  return { a: WORLDS[idx], b: WORLDS[idx + 1], t };
}

function hash01(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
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
  const starFieldRef = useRef<THREE.Points>(null);

  // Per-chapter 3D sculpture groups (0..5)
  const shape0Ref = useRef<THREE.Group>(null);
  const shape1Ref = useRef<THREE.Group>(null);
  const shape2Ref = useRef<THREE.Group>(null);
  const shape3Ref = useRef<THREE.Group>(null);
  const shape4Ref = useRef<THREE.Group>(null);
  const shape5Ref = useRef<THREE.Group>(null);

  // Articulated sub-parts for Interstellar animation
  const gargantuaMoonRef = useRef<THREE.Mesh>(null);
  const prismCageRef = useRef<THREE.Mesh>(null);
  const tesseractInnerRef = useRef<THREE.Mesh>(null);
  const tarsARef = useRef<THREE.Mesh>(null);
  const tarsBRef = useRef<THREE.Mesh>(null);
  const tarsCRef = useRef<THREE.Mesh>(null);
  const orreryARef = useRef<THREE.Mesh>(null);
  const orreryBRef = useRef<THREE.Mesh>(null);
  const orreryCRef = useRef<THREE.Mesh>(null);

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gargantuaMatRef = useRef<any>(null);

  const prevScrollYRef = useRef(0);
  const smoothVelRef = useRef(0);

  const { invalidate } = useThree();

  const streakSeeds = useMemo(() => createStreakSeeds(), []);
  const streakGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(STREAK_COUNT * 2 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const starGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(STAR_COUNT * 3);
    for (let i = 0; i < STAR_COUNT; i += 1) {
      const theta = hash01(i + 1) * Math.PI * 2;
      const radius = 2.6 + hash01(i + 101) * 9.5;
      const z = -16 + hash01(i + 202) * 18.5;
      const base = i * 3;
      positions[base] = Math.cos(theta) * radius;
      positions[base + 1] = Math.sin(theta) * radius * 0.72;
      positions[base + 2] = z;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      streakGeometry.dispose();
      starGeometry.dispose();
    };
  }, [streakGeometry, starGeometry]);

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
    const elapsed = state.clock.elapsedTime;

    const telemetry = getCosmicScrollTelemetry();
    const { a, b, t } = sampleWorldByChapterFloat(telemetry.chapterFloat);
    const [seamPortal, seamVeil, seamLens, seamExp, seamContact] =
      telemetry.seams;

    // Interstellar scroll-velocity estimation for subtle gravitational surge
    const deltaY = telemetry.scrollY - prevScrollYRef.current;
    prevScrollYRef.current = telemetry.scrollY;
    const instantVel = THREE.MathUtils.clamp(deltaY * 0.04, -3.5, 3.5);
    smoothVelRef.current = THREE.MathUtils.lerp(
      smoothVelRef.current,
      motionOn ? instantVel : 0,
      alpha,
    );
    const velMag = Math.abs(smoothVelRef.current);

    colors.primaryA.set(a.primary);
    colors.primaryB.set(b.primary);
    colors.blendedPrimary.lerpColors(colors.primaryA, colors.primaryB, t);

    colors.secondaryA.set(a.secondary);
    colors.secondaryB.set(b.secondary);
    colors.blendedSecondary.lerpColors(colors.secondaryA, colors.secondaryB, t);

    colors.accentA.set(a.accent);
    colors.accentB.set(b.accent);
    colors.blendedAccent.lerpColors(colors.accentA, colors.accentB, t);

    const px = motionOn ? cosmicPointer.normX * 0.48 : 0;
    const py = motionOn ? cosmicPointer.normY * 0.32 : 0;

    const portalPushZ = motionOn ? -seamPortal.intensity * 1.4 : 0;
    const velPushZ = motionOn ? -Math.min(velMag * 0.18, 0.45) : 0;
    const veilShiftX = motionOn
      ? (0.5 - seamVeil.progress) * seamVeil.intensity * 0.85
      : 0;
    const orbitPitchY = motionOn
      ? seamExp.intensity * 0.4 + seamContact.intensity * 0.32
      : 0;
    const orbitPitchX = motionOn
      ? Math.sin(seamExp.progress * Math.PI) * 0.24 * seamExp.intensity
      : 0;

    const aspect = state.size.width / Math.max(1, state.size.height);
    const narrowFactor = THREE.MathUtils.clamp(
      (aspect - 0.45) / (1.2 - 0.45),
      0,
      1,
    );
    const xSpread = THREE.MathUtils.lerp(0.24, 1, narrowFactor);
    const camPullZ = THREE.MathUtils.lerp(2.2, 0, narrowFactor);
    const aspectScale = THREE.MathUtils.lerp(0.76, 1, narrowFactor);

    colors.targetCamPos.set(
      THREE.MathUtils.lerp(a.camPos[0], b.camPos[0], t) * xSpread +
        px +
        veilShiftX +
        orbitPitchX,
      THREE.MathUtils.lerp(a.camPos[1], b.camPos[1], t) + py + orbitPitchY,
      THREE.MathUtils.lerp(a.camPos[2], b.camPos[2], t) +
        camPullZ +
        portalPushZ +
        velPushZ,
    );

    state.camera.position.lerp(colors.targetCamPos, alpha);
    colors.lookAtTarget.set(px * 0.16, py * 0.12, 0);
    state.camera.lookAt(colors.lookAtTarget);

    // Master sculpture group positioning & smooth morph weighting per chapter
    const group = groupRef.current;
    if (group) {
      const gx = THREE.MathUtils.lerp(a.groupPos[0], b.groupPos[0], t) * xSpread;
      const gy = THREE.MathUtils.lerp(a.groupPos[1], b.groupPos[1], t);
      const gz = THREE.MathUtils.lerp(a.groupPos[2], b.groupPos[2], t);

      const lensZoomZ = motionOn ? seamLens.intensity * 2.1 : 0;
      const targetScale =
        aspectScale * (motionOn ? 1 + seamLens.intensity * 0.36 : 1);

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
          elapsed * 0.14 +
            cosmicPointer.normX * 0.34 +
            seamExp.intensity * 0.42 +
            smoothVelRef.current * 0.12,
          alpha,
        );
        group.rotation.x = THREE.MathUtils.lerp(
          group.rotation.x,
          cosmicPointer.normY * 0.24 +
            Math.sin(elapsed * 0.28) * 0.08 +
            seamVeil.intensity * 0.26,
          alpha,
        );
      }
    }

    // Smooth cubic weight switching between all 6 chapter sculptures
    const shapeRefs = [
      shape0Ref.current,
      shape1Ref.current,
      shape2Ref.current,
      shape3Ref.current,
      shape4Ref.current,
      shape5Ref.current,
    ];
    for (let i = 0; i < shapeRefs.length; i += 1) {
      const node = shapeRefs[i];
      if (!node) continue;
      const dist = Math.abs(telemetry.chapterFloat - i);
      const raw = Math.max(0, 1 - dist);
      const weight = raw * raw * (3 - 2 * raw);
      const show = weight > 0.015;
      node.visible = show;
      if (show) {
        node.scale.setScalar(weight);
        if (motionOn) {
          node.rotation.z = (1 - weight) * 0.75;
        }
      }
    }

    // Sub-animations for Interstellar sculptures when visible
    if (gargantuaMoonRef.current && shape0Ref.current?.visible && motionOn) {
      const mAngle = elapsed * 0.65;
      gargantuaMoonRef.current.position.set(
        Math.cos(mAngle) * 2.25,
        Math.sin(mAngle) * 0.55,
        Math.sin(mAngle) * 2.25,
      );
    }

    if (prismCageRef.current && shape1Ref.current?.visible && motionOn) {
      prismCageRef.current.rotation.y -= dt * 0.22;
      prismCageRef.current.rotation.z += dt * 0.12;
    }

    if (shape2Ref.current?.visible && motionOn) {
      if (tesseractInnerRef.current) {
        tesseractInnerRef.current.rotation.x += dt * 0.28;
        tesseractInnerRef.current.rotation.y -= dt * 0.34;
      }
      // TARS articulated monolith walk oscillation
      if (tarsARef.current) tarsARef.current.rotation.x = Math.sin(elapsed * 1.4) * 0.22;
      if (tarsBRef.current) tarsBRef.current.rotation.x = Math.sin(elapsed * 1.4 + 1.05) * 0.16;
      if (tarsCRef.current) tarsCRef.current.rotation.x = Math.sin(elapsed * 1.4 + 2.1) * 0.22;
    }

    if (shape4Ref.current?.visible && motionOn) {
      if (orreryARef.current) orreryARef.current.rotation.x += dt * 0.32;
      if (orreryBRef.current) orreryBRef.current.rotation.y += dt * 0.42;
      if (orreryCRef.current) orreryCRef.current.rotation.z -= dt * 0.36;
    }

    if (ringARef.current && motionOn) {
      ringARef.current.rotation.z += dt * (0.1 + seamPortal.intensity * 0.45 + velMag * 0.08);
      ringARef.current.rotation.x =
        Math.PI / 2.6 + cosmicPointer.normY * 0.14 + seamVeil.intensity * 0.25;
    }
    if (ringBRef.current && motionOn) {
      ringBRef.current.rotation.z -= dt * (0.08 + seamLens.intensity * 0.42 + velMag * 0.06);
    }

    // Interstellar Deep Starfield Parallax & Velocity Drift
    if (starFieldRef.current && motionOn) {
      starFieldRef.current.rotation.z += dt * (0.015 + velMag * 0.035);
      starFieldRef.current.rotation.y = THREE.MathUtils.lerp(
        starFieldRef.current.rotation.y,
        -cosmicPointer.normX * 0.09,
        alpha,
      );
      starFieldRef.current.position.y = THREE.MathUtils.lerp(
        starFieldRef.current.position.y,
        (0.5 - telemetry.globalProgress) * 2.1,
        alpha,
      );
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
      const warpIntensity = motionOn ? Math.max(seamPortal.intensity, Math.min(velMag * 0.28, 0.55)) : 0;
      const showWarp = warpIntensity > 0.025;
      streaksRef.current.visible = showWarp;

      if (showWarp) {
        const posAttr = streakGeometry.getAttribute(
          "position",
        ) as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        const streakLen = 0.4 + warpIntensity * 2.55;

        for (let i = 0; i < STREAK_COUNT; i += 1) {
          const seed = streakSeeds[i];
          const zProgress =
            (seed.zOffset +
              elapsed * (1.25 + velMag * 0.45) * seed.speed +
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
        streakMatRef.current.opacity = warpIntensity * 0.65;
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

    if (gargantuaMatRef.current) {
      gargantuaMatRef.current.color.lerp(colors.blendedPrimary, alpha);
      gargantuaMatRef.current.emissive.lerp(colors.blendedSecondary, alpha);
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

      <group ref={groupRef} position={[2.25, 0.12, -0.85]}>
        {/* 01 INTRO: Gargantua Accretion Core + Flat Halo Disk + Orbiting Moon */}
        <group ref={shape0Ref}>
          <mesh>
            <sphereGeometry args={[1.15, 56, 56]} />
            <MeshDistortMaterial
              ref={gargantuaMatRef}
              color="#E58B70"
              emissive="#C96A50"
              emissiveIntensity={0.08}
              roughness={0.44}
              metalness={0.16}
              distort={0.24}
              speed={motionOn ? 1.45 : 0}
            />
          </mesh>
          {/* Relativistic Flat Accretion Disk */}
          <mesh rotation={[Math.PI / 2.25, 0.25, 0]} scale={[1, 1, 0.12]}>
            <torusGeometry args={[1.76, 0.14, 16, 120]} />
            <meshStandardMaterial
              color="#DFA474"
              metalness={0.35}
              roughness={0.42}
              transparent
              opacity={0.78}
            />
          </mesh>
          {/* Polar Gravitational Lensing Ring */}
          <mesh rotation={[0.15, 0.4, Math.PI / 2]}>
            <torusGeometry args={[1.48, 0.014, 14, 120]} />
            <meshStandardMaterial
              color="#686058"
              metalness={0.65}
              roughness={0.35}
              transparent
              opacity={0.46}
            />
          </mesh>
          <mesh ref={gargantuaMoonRef} position={[2.25, 0, 0]}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial
              color="#173F9D"
              roughness={0.35}
              metalness={0.35}
            />
          </mesh>
        </group>

        {/* 02 ABOUT: Faceted Monolith Crystal Octahedron + Wireframe Cage */}
        <group ref={shape1Ref} visible={false}>
          <mesh>
            <octahedronGeometry args={[1.18, 0]} />
            <meshStandardMaterial
              color="#8EBAA6"
              roughness={0.32}
              metalness={0.2}
              flatShading
            />
          </mesh>
          <mesh ref={prismCageRef}>
            <icosahedronGeometry args={[1.6, 0]} />
            <meshStandardMaterial
              color="#5A554E"
              wireframe
              transparent
              opacity={0.48}
            />
          </mesh>
        </group>

        {/* 03 STACK: Interstellar TARS Monolith Trio inside Tesseract Hypercube */}
        <group ref={shape2Ref} visible={false}>
          <mesh>
            <boxGeometry args={[2.05, 2.05, 2.05]} />
            <meshStandardMaterial
              color="#5E7BB8"
              wireframe
              transparent
              opacity={0.45}
            />
          </mesh>
          <mesh ref={tesseractInnerRef}>
            <boxGeometry args={[1.46, 1.46, 1.46]} />
            <meshStandardMaterial
              color="#B8650A"
              wireframe
              transparent
              opacity={0.5}
            />
          </mesh>
          <mesh ref={tarsARef} position={[-0.36, 0, 0]}>
            <boxGeometry args={[0.28, 1.12, 0.22]} />
            <meshStandardMaterial color="#8FA8D8" roughness={0.35} metalness={0.28} />
          </mesh>
          <mesh ref={tarsBRef} position={[0, 0, 0]}>
            <boxGeometry args={[0.28, 1.12, 0.22]} />
            <meshStandardMaterial color="#6C87BD" roughness={0.35} metalness={0.28} />
          </mesh>
          <mesh ref={tarsCRef} position={[0.36, 0, 0]}>
            <boxGeometry args={[0.28, 1.12, 0.22]} />
            <meshStandardMaterial color="#8FA8D8" roughness={0.35} metalness={0.28} />
          </mesh>
        </group>

        {/* 04 WORKS: Continuous Möbius Torus Knot Artifact */}
        <group ref={shape3Ref} visible={false}>
          <mesh>
            <torusKnotGeometry args={[0.92, 0.24, 128, 24]} />
            <meshStandardMaterial
              color="#C495A0"
              roughness={0.36}
              metalness={0.22}
            />
          </mesh>
        </group>

        {/* 05 EXPERIENCE: Astronomical 3-Axis Gravitational Orrery */}
        <group ref={shape4Ref} visible={false}>
          <mesh>
            <octahedronGeometry args={[0.45, 0]} />
            <meshStandardMaterial
              color="#DCB179"
              roughness={0.32}
              metalness={0.28}
              flatShading
            />
          </mesh>
          <mesh ref={orreryARef} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[1.88, 0.026, 16, 120]} />
            <meshStandardMaterial color="#BA8E55" metalness={0.55} roughness={0.35} />
          </mesh>
          <mesh ref={orreryBRef} rotation={[0, 0.7, 0.5]}>
            <torusGeometry args={[1.46, 0.022, 16, 100]} />
            <meshStandardMaterial color="#4A4742" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh ref={orreryCRef} rotation={[1.1, 0.3, 0]}>
            <torusGeometry args={[1.06, 0.018, 16, 90]} />
            <meshStandardMaterial color="#D63A17" metalness={0.45} roughness={0.38} />
          </mesh>
        </group>

        {/* 06 CONTACT: Interstellar Endurance 12-Module Ring Station */}
        <group ref={shape5Ref} visible={false} rotation={[0.35, -0.25, 0]}>
          <mesh>
            <torusGeometry args={[1.65, 0.016, 14, 128]} />
            <meshStandardMaterial color="#5C5750" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.24, 0.24, 0.58, 24]} />
            <meshStandardMaterial color="#E58B70" metalness={0.35} roughness={0.36} />
          </mesh>
          {ENDURANCE_MODULES.map((mod) => (
            <mesh
              key={mod.key}
              position={[mod.x, mod.y, 0]}
              rotation={[0, 0, mod.angle]}
            >
              <boxGeometry args={[0.24, 0.14, 0.16]} />
              <meshStandardMaterial
                color={mod.key % 3 === 0 ? "#8FA8D8" : "#DFDCD6"}
                roughness={0.36}
                metalness={0.3}
              />
            </mesh>
          ))}
        </group>

        {/* Shared Outer Precision Orbital Gimbal Rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.12, 0.009, 16, 120]} />
          <meshStandardMaterial
            color="#5c5750"
            metalness={0.55}
            roughness={0.4}
            transparent
            opacity={0.34}
          />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.4, 0.2]}>
          <torusGeometry args={[2.52, 0.007, 16, 120]} />
          <meshStandardMaterial
            color="#b87c38"
            metalness={0.55}
            roughness={0.38}
            transparent
            opacity={0.32}
          />
        </mesh>

        {/* Transition 3 Refractive Gravitational Lens Ring */}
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

      {/* Interstellar Deep Starfield */}
      <points ref={starFieldRef} geometry={starGeometry}>
        <pointsMaterial
          color="#5C564E"
          size={0.042}
          sizeAttenuation
          transparent
          opacity={0.48}
          depthWrite={false}
        />
      </points>

      {/* Interstellar Wormhole / Warp Streaks */}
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
