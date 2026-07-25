"use client";

import { useMemo, useEffect, useRef } from "react";
import { useGLTF, Environment, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type ExhibitionModelProps = {
  modelPath?: string;
  hdrPath?: string;
  beamTexturePath?: string;
  scrollProgress?: number;
};

export default function ExhibitionModel({
  modelPath = "/model/final-scene.glb",
  hdrPath = "/model/dikhololo_night_1k.hdr",
  beamTexturePath = "/images/beam_linear_1024x2048.png",
  scrollProgress = 0,
}: ExhibitionModelProps) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef<THREE.Group>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);
  const screenFillLightRef = useRef<THREE.PointLight>(null);
  const spotLightTargetRef = useRef<THREE.Object3D>(new THREE.Object3D());
  const { viewport } = useThree();

  // Load the wall light beam texture
  const beamTexture = useTexture(beamTexturePath);

  useEffect(() => {
    if (beamTexture) {
      beamTexture.wrapS = THREE.ClampToEdgeWrapping;
      beamTexture.wrapT = THREE.ClampToEdgeWrapping;
      beamTexture.needsUpdate = true;
    }
  }, [beamTexture]);

  // Dynamic radial dark blur gradient texture for behind the whiteboard screen
  const backdropBlurTexture = useMemo(() => {
    if (typeof document === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const gradient = ctx.createRadialGradient(256, 256, 40, 256, 256, 256);
      gradient.addColorStop(0, "rgba(4, 4, 4, 0.4)");
      gradient.addColorStop(0.5, "rgba(2, 2, 2, 0.85)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 1.0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 512, 512);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  // Clone GLTF scene to prevent mutations across re-renders
  const clonedScene = useMemo(() => scene.clone(true), [scene]);

  useEffect(() => {
    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const name = (mesh.name || "").toLowerCase();
        const matName = (
          mesh.material ? (mesh.material as THREE.Material).name || "" : ""
        ).toLowerCase();

        // Detect projector screen / whiteboard display mesh
        const isScreen =
          name.includes("screen") ||
          name.includes("display") ||
          name.includes("board") ||
          name.includes("canvas") ||
          name.includes("picture") ||
          matName.includes("screen") ||
          matName.includes("display");

        const isBackWall =
          name.includes("back") ||
          name.includes("rear") ||
          name.includes("wall_back");

        if (isScreen) {
          // Projector screen display self-illuminated & shadow-free
          mesh.castShadow = false;
          mesh.receiveShadow = false;
        } else {
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }

        if (mesh.material) {
          const originalMat = Array.isArray(mesh.material)
            ? mesh.material[0]
            : mesh.material;

          // Create a cloned material instance for this GLTF mesh
          const mat = originalMat.clone() as THREE.MeshStandardMaterial;

          if (isScreen) {
            // Projector screen display surface: bright, self-lit, no shadow
            mat.envMapIntensity = 1.3;
            mat.roughness = 0.05;
            mat.metalness = 0.0;
            mat.emissive = new THREE.Color("#ffffff");
            mat.emissiveIntensity = 0.38;
          } else if (isBackWall) {
            // Deep dark raw black matte finish behind the whiteboard
            mat.color = new THREE.Color("#050505");
            mat.roughness = 0.95;
            mat.envMapIntensity = 0.2;
          } else {
            mat.envMapIntensity = 0.55;
            mat.roughness = Math.max(0.2, mat.roughness ?? 0.5);
          }

          // Apply light beam texture map directly to side wall meshes
          if (
            name.includes("wall") ||
            name.includes("side") ||
            name.includes("left") ||
            name.includes("right")
          ) {
            mat.map = beamTexture;
            mat.emissiveMap = beamTexture;
            mat.emissive = new THREE.Color("#ffffff");
            mat.emissiveIntensity = 0.75;
          }

          // Enhance emissive glow on floor edge light strips
          if (
            name.includes("light") ||
            name.includes("strip") ||
            name.includes("emissive") ||
            name.includes("led") ||
            (mat.emissive && mat.emissive.getHex() > 0)
          ) {
            mat.emissive = new THREE.Color("#ffffff");
            mat.emissiveIntensity = 5.0;
          }

          mat.needsUpdate = true;
          mesh.material = mat;
        }
      }
    });
  }, [clonedScene, beamTexture]);

  // Responsive aspect-ratio model scale - balanced for clean room proportion
  const aspectMultiplier = Math.max(1, viewport.aspect / 1.6);
  const baseScale = 3.4 * aspectMultiplier;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = baseScale * (1.0 + scrollProgress * 0.4);
    const damp = Math.min(1, delta * 5.0);

    // Scale group on scroll
    groupRef.current.scale.x = THREE.MathUtils.lerp(
      groupRef.current.scale.x,
      targetScale,
      damp,
    );
    groupRef.current.scale.y = THREE.MathUtils.lerp(
      groupRef.current.scale.y,
      targetScale,
      damp,
    );
    groupRef.current.scale.z = THREE.MathUtils.lerp(
      groupRef.current.scale.z,
      targetScale,
      damp,
    );

    // Dynamic brightness scaling when camera moves close to screen
    if (spotLightRef.current) {
      const targetSpotIntensity = 9.0 + scrollProgress * 11.0;
      spotLightRef.current.intensity = THREE.MathUtils.lerp(
        spotLightRef.current.intensity,
        targetSpotIntensity,
        damp,
      );
    }

    if (screenFillLightRef.current) {
      const targetFillIntensity = 3.0 + scrollProgress * 5.0;
      screenFillLightRef.current.intensity = THREE.MathUtils.lerp(
        screenFillLightRef.current.intensity,
        targetFillIntensity,
        damp,
      );
    }
  });

  return (
    <group ref={groupRef}>
      {/* ── HDRI Environment Ambient Map ───────────────────────────── */}
      <Environment
        files={hdrPath}
        background={false}
        environmentIntensity={0.9}
      />

      {/* ── Ambient Scene Lighting ─────────────────────────────────── */}
      <ambientLight intensity={0.95} color="#e8efff" />

      {/* ── Target Object Centered on Whiteboard Screen ────────────── */}
      <primitive
        object={spotLightTargetRef.current}
        position={[0, 2.3, -2.5]}
      />

      {/* ── Hanging Projector Spotlight (Originating from Projector Lens) ── */}
      <spotLight
        ref={spotLightRef}
        position={[0, 4.8, 0.5]}
        target={spotLightTargetRef.current}
        intensity={9.0}
        angle={0.78}
        penumbra={0.55}
        color="#fffef5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.0001}
      />

      {/* ── Whiteboard Screen Display Front Accent Light ──────────────── */}
      <pointLight
        ref={screenFillLightRef}
        position={[0, 2.3, -2.2]}
        intensity={3.0}
        color="#ffffff"
        distance={12}
      />

      {/* ── Dark Blurred Shade Backdrop Plane Behind Whiteboard Screen ── */}
      {backdropBlurTexture && (
        <mesh position={[0, 2.5, -3.2]}>
          <planeGeometry args={[16, 10]} />
          <meshBasicMaterial
            map={backdropBlurTexture}
            transparent
            opacity={0.96}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* ── Left Inner Wall Light Beam Image (beam_linear_1024x2048.png) ─ */}
      <mesh position={[-2.8, 2.5, -1.5]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[14, 7]} />
        <meshBasicMaterial
          map={beamTexture}
          transparent
          opacity={0.92}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthTest={false}
        />
      </mesh>

      {/* ── Right Inner Wall Light Beam Image (beam_linear_1024x2048.png) ─ */}
      <mesh position={[2.8, 2.5, -1.5]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[14, 7]} />
        <meshBasicMaterial
          map={beamTexture}
          transparent
          opacity={0.92}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthTest={false}
        />
      </mesh>

      {/* ── The 3D GLTF Gallery Room Model ─────────────────────────── */}
      <primitive object={clonedScene} position={[0, 0, 0]} />
    </group>
  );
}

useGLTF.preload("/model/final-scene.glb");
