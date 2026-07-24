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

// 5 Parabolic / Projectile Trajectory Keyframes matching Image 1 to Image 5
const KEYFRAMES: Keyframe[] = [
  // Image 1: High top-down header view framing top screen under 36vh solid black banner
  { progress: 0.0, pos: [0, 16.5, 3.2], target: [0, 1.5, -5.5], fov: 48 },
  // Image 2: Descending into top of room cavity as banner slides up
  { progress: 0.25, pos: [0, 11.5, 3.6], target: [0, 1.2, -4.0], fov: 55 },
  // Image 3: Arching downward inside 3D room
  { progress: 0.55, pos: [0, 6.2, 4.8], target: [0, 1.0, -2.5], fov: 62 },
  // Image 4: Leveling out near spotlight & [ VIEW CASE ]
  { progress: 0.8, pos: [0, 2.6, 5.2], target: [0, 0.9, -1.5], fov: 68 },
  // Image 5: Eye-Level Close View in front of Screen Whiteboard
  { progress: 1.0, pos: [0, 1.4, 5.5], target: [0, 0.9, -1.0], fov: 74 },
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
  // Smoothstep easing for silky smooth keyframe transitions
  const t = rawT * rawT * (3 - 2 * rawT);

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
  const currentTargetRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 1.5, -5.5));

  useFrame((state, delta) => {
    // 1. Compute projectile trajectory keyframe pose based on scroll
    const { pos, target, fov } = interpolateKeyframes(scrollProgress);

    // 2. Interactive Mouse Parallax (Tilts & shifts camera with cursor move)
    const mouseOffsetX = state.pointer.x * 0.75;
    const mouseOffsetY = state.pointer.y * 0.45;
    const mouseTargetX = state.pointer.x * 0.55;
    const mouseTargetY = state.pointer.y * 0.35;

    const desiredPosX = pos[0] + mouseOffsetX;
    const desiredPosY = pos[1] + mouseOffsetY;
    const desiredPosZ = pos[2];

    const desiredTargetX = target[0] + mouseTargetX;
    const desiredTargetY = target[1] + mouseTargetY;
    const desiredTargetZ = target[2];

    const damp = Math.min(1, delta * 5.0);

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
