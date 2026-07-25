"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface Keyframe {
  progress: number;
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
}

// 5 Eased Keyframes: Top-Down Arc -> Far Back Floor Landing -> Low Floor-Hugging Glide to Light Beams
const KEYFRAMES: Keyframe[] = [
  // 1. Progress 0.0: High top-down view looking down into 3D floor & spotlight area
  { progress: 0.0, pos: [0, 16.0, 2.0], target: [0, 1.2, -1.8], fov: 46 },
  // 2. Progress 0.25: Curved projectile arc descending towards far back floor entrance
  { progress: 0.25, pos: [0, 10.5, 5.5], target: [0, 1.3, -1.8], fov: 50 },
  // 3. Progress 0.50: Landing further back on the floor ("floor je point namtiche tar arktu picone nambe")
  { progress: 0.50, pos: [0, 1.6, 7.8], target: [0, 1.4, -1.8], fov: 54 },
  // 4. Progress 0.75: Low floor-hugging forward glide ("floor sathe gheshe shamne agabe, arktu nichu nambe agabe")
  { progress: 0.75, pos: [0, 1.4, 5.2], target: [0, 1.6, -1.8], fov: 56 },
  // 5. Progress 1.0: Stopping right at the floor light beams / spotlight area ("bim gulo oi khane end hbe")
  { progress: 1.0, pos: [0, 1.35, 2.9], target: [0, 2.10, -1.8], fov: 54 },
];

function interpolateKeyframes(p: number) {
  const clampedP = Math.max(0, Math.min(1, p));

  let i = 0;
  while (i < KEYFRAMES.length - 1 && KEYFRAMES[i + 1].progress < clampedP) {
    i++;
  }

  if (i >= KEYFRAMES.length - 1) {
    const last = KEYFRAMES[KEYFRAMES.length - 1];
    return { pos: last.pos, target: last.target, fov: last.fov };
  }

  const k1 = KEYFRAMES[i];
  const k2 = KEYFRAMES[i + 1];

  const rawT = (clampedP - k1.progress) / (k2.progress - k1.progress);
  // Ultra-silky Quintic Smootherstep Easing: 6t^5 - 15t^4 + 10t^3 (Zero 1st & 2nd derivatives at endpoints)
  const t = rawT * rawT * rawT * (rawT * (rawT * 6 - 15) + 10);

  const posX = THREE.MathUtils.lerp(k1.pos[0], k2.pos[0], t);
  const posY = THREE.MathUtils.lerp(k1.pos[1], k2.pos[1], t);
  const posZ = THREE.MathUtils.lerp(k1.pos[2], k2.pos[2], t);

  const targetX = THREE.MathUtils.lerp(k1.target[0], k2.target[0], t);
  const targetY = THREE.MathUtils.lerp(k1.target[1], k2.target[1], t);
  const targetZ = THREE.MathUtils.lerp(k1.target[2], k2.target[2], t);

  const fov = THREE.MathUtils.lerp(k1.fov, k2.fov, t);

  return {
    pos: [posX, posY, posZ] as [number, number, number],
    target: [targetX, targetY, targetZ] as [number, number, number],
    fov,
  };
}

export default function ExhibitionCameraRig({
  scrollProgress,
}: {
  scrollProgress: number;
}) {
  const { camera } = useThree();
  const currentTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.2, -1.8));

  useFrame((state, delta) => {
    // 1. Compute projectile trajectory keyframe pose with smootherstep
    const { pos, target, fov } = interpolateKeyframes(scrollProgress);

    // Dynamic ~3.0° pitch inclination bend during projectile arc & floor glide
    const pitchBendOffset = Math.sin(scrollProgress * Math.PI) * 0.28;

    // 2. Interactive Mouse Parallax (Tilts & shifts camera with cursor move)
    const mouseOffsetX = state.pointer.x * 0.65;
    const mouseOffsetY = state.pointer.y * 0.35;
    const mouseTargetX = state.pointer.x * 0.45;
    const mouseTargetY = state.pointer.y * 0.25;

    const desiredPosX = pos[0] + mouseOffsetX;
    const desiredPosY = pos[1] + mouseOffsetY;
    const desiredPosZ = pos[2];

    const desiredTargetX = target[0] + mouseTargetX;
    const desiredTargetY = target[1] + pitchBendOffset + mouseTargetY;
    const desiredTargetZ = target[2];

    const damp = Math.min(1, delta * 3.8);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, desiredPosX, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, desiredPosY, damp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, desiredPosZ, damp);

    currentTargetRef.current.x = THREE.MathUtils.lerp(
      currentTargetRef.current.x,
      desiredTargetX,
      damp
    );
    currentTargetRef.current.y = THREE.MathUtils.lerp(
      currentTargetRef.current.y,
      desiredTargetY,
      damp
    );
    currentTargetRef.current.z = THREE.MathUtils.lerp(
      currentTargetRef.current.z,
      desiredTargetZ,
      damp
    );

    if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
      const pCam = camera as THREE.PerspectiveCamera;
      pCam.fov = THREE.MathUtils.lerp(pCam.fov, fov, damp);
      pCam.updateProjectionMatrix();
    }

    camera.lookAt(currentTargetRef.current);
  });

  return null;
}
