"use client";

import { useMemo, useEffect, useRef, useState } from "react";
import { useGLTF, Environment, useTexture } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { gsap } from "@/lib/gsap";
import * as THREE from "three";

type ExhibitionModelProps = {
  modelPath?: string;
  hdrPath?: string;
  beamTexturePath?: string;
  projectImagePath?: string;
  scrollProgress?: number;
  onScreenHoverChange?: (hovered: boolean) => void;
};

const PROJECT_IMAGES = [
  "/projects/easyfile-magnesifant.png",
  "/projects/atlash.ai.png",
  "/projects/sane-church.png",
];

export default function ExhibitionModel({
  modelPath = "/model/final-scene.glb",
  hdrPath = "/model/dikhololo_night_1k.hdr",
  beamTexturePath = "/images/beam_linear_1024x2048.png",
  scrollProgress = 0,
  onScreenHoverChange,
}: ExhibitionModelProps) {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef<THREE.Group>(null);
  const spotLightRef = useRef<THREE.SpotLight>(null);
  const screenFillLightRef = useRef<THREE.PointLight>(null);
  const spotLightTargetRef = useRef<THREE.Object3D>(new THREE.Object3D());
  const { viewport } = useThree();

  // Load the wall light beam texture and array of project image textures
  const beamTexture = useTexture(beamTexturePath);
  const projectTextures = useTexture(PROJECT_IMAGES);

  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [transitionProgress, setTransitionProgress] = useState(1);
  const prevProjectIndex = useRef(0);
  const pointerDownX = useRef<number | null>(null);

  useEffect(() => {
    if (beamTexture) {
      beamTexture.wrapS = THREE.ClampToEdgeWrapping;
      beamTexture.wrapT = THREE.ClampToEdgeWrapping;
      beamTexture.needsUpdate = true;
    }
  }, [beamTexture]);

  useEffect(() => {
    projectTextures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
      tex.flipY = true;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.anisotropy = 16;
      tex.center.set(0.5, 0.5);
      tex.rotation = 0;
      tex.repeat.set(1.0, 1.0);
      tex.needsUpdate = true;
    });
  }, [projectTextures]);

  const switchProject = (nextIdx: number) => {
    if (nextIdx === activeProjectIndex) return;
    prevProjectIndex.current = activeProjectIndex;
    setActiveProjectIndex(nextIdx);
    setTransitionProgress(0);

    const obj = { progress: 0 };
    gsap.to(obj, {
      progress: 1,
      duration: 0.55,
      ease: "power2.inOut",
      onUpdate: () => {
        setTransitionProgress(obj.progress);
      },
    });
  };

  const handleNext = () => {
    switchProject((activeProjectIndex + 1) % PROJECT_IMAGES.length);
  };

  const handlePrev = () => {
    switchProject(
      (activeProjectIndex - 1 + PROJECT_IMAGES.length) % PROJECT_IMAGES.length
    );
  };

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

        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (mesh.material) {
          if (Array.isArray(mesh.material)) {
            // Traverse array of materials (Cylinder.008 contains 7 primitives)
            mesh.material = mesh.material.map((origMat, idx) => {
              const mat = (origMat as THREE.MeshStandardMaterial).clone();
              const matName = (mat.name || "").toLowerCase();

              // Material index 2 (named "Material") is the White Outer Frame / Bezel Surface
              const isScreenMat =
                idx === 2 ||
                matName === "material" ||
                matName.includes("screen") ||
                matName.includes("display") ||
                matName.includes("board");

              if (isScreenMat) {
                // Bright clean white outer frame / bezel matching sample image
                mat.color = new THREE.Color("#ffffff");
                mat.emissive = new THREE.Color("#ffffff");
                mat.emissiveIntensity = 0.38;
                mat.roughness = 0.05;
                mat.metalness = 0.0;
                mat.envMapIntensity = 1.3;
                mat.needsUpdate = true;
              } else if (
                matName.includes("wall") ||
                matName.includes("side") ||
                name.includes("wall")
              ) {
                mat.map = beamTexture;
                mat.emissiveMap = beamTexture;
                mat.emissive = new THREE.Color("#ffffff");
                mat.emissiveIntensity = 0.75;
                mat.needsUpdate = true;
              } else if (
                matName.includes("emission") ||
                matName.includes("emissive") ||
                matName.includes("led") ||
                (mat.emissive && mat.emissive.getHex() > 0)
              ) {
                mat.emissive = new THREE.Color("#ffffff");
                mat.emissiveIntensity = 5.0;
                mat.needsUpdate = true;
              }

              return mat;
            });
          } else {
            const mat = (mesh.material as THREE.MeshStandardMaterial).clone();
            const matName = (mat.name || "").toLowerCase();

            if (
              matName === "material" ||
              matName.includes("screen") ||
              matName.includes("display") ||
              matName.includes("board") ||
              name.includes("screen") ||
              name.includes("display")
            ) {
              mat.color = new THREE.Color("#ffffff");
              mat.emissive = new THREE.Color("#ffffff");
              mat.emissiveIntensity = 0.38;
              mat.roughness = 0.05;
              mat.metalness = 0.0;
              mat.envMapIntensity = 1.3;
              mat.needsUpdate = true;
            }

            mesh.material = mat;
          }
        }
      }
    });
  }, [clonedScene, beamTexture]);

  // Responsive aspect-ratio model scale - balanced for clean room proportion
  const isNarrowViewport = viewport.aspect < 0.8;
  const aspectMultiplier = Math.max(1, viewport.aspect / 1.6);
  const baseScale = (isNarrowViewport ? 2.65 : 3.4) * aspectMultiplier;
  const scrollScaleGrowth = isNarrowViewport ? 0.2 : 0.4;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetScale = baseScale * (1.0 + scrollProgress * scrollScaleGrowth);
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

      {/* ── Solid Black Opaque Backing Panel (Blocks 100% background transparency) ── */}
      <mesh position={[0.0037, 0.2529, -0.680]}>
        <planeGeometry args={[0.735, 0.390]} />
        <meshBasicMaterial color="#050505" depthWrite={true} />
      </mesh>

      {/* ── Previous Base Project Display Surface (for GSAP cross-fade) ── */}
      {transitionProgress < 1 && (
        <mesh position={[0.0037, 0.2529, -0.676]}>
          <planeGeometry args={[0.725, 0.382]} />
          <meshBasicMaterial
            map={projectTextures[prevProjectIndex.current]}
            transparent={false}
            depthWrite={true}
            depthTest={true}
            toneMapped={false}
          />
        </mesh>
      )}

      {/* ── Active HD Display Screen Surface inside White Outer Bezel Frame ── */}
      <mesh
        position={[0.0037, 0.2529, -0.675]}
        onPointerDown={(e) => {
          e.stopPropagation();
          pointerDownX.current = e.clientX;
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          if (pointerDownX.current !== null) {
            const diffX = e.clientX - pointerDownX.current;
            if (Math.abs(diffX) > 25) {
              if (diffX < 0) {
                handleNext();
              } else {
                handlePrev();
              }
            } else {
              handleNext();
            }
            pointerDownX.current = null;
          }
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onScreenHoverChange?.(true);
        }}
        onPointerMove={(e) => {
          e.stopPropagation();
          onScreenHoverChange?.(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          pointerDownX.current = null;
          onScreenHoverChange?.(false);
        }}
      >
        <planeGeometry args={[0.725, 0.382]} />
        <meshBasicMaterial
          map={projectTextures[activeProjectIndex]}
          transparent={transitionProgress < 1}
          opacity={transitionProgress}
          depthWrite={true}
          depthTest={true}
          toneMapped={false}
        />
      </mesh>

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
useTexture.preload("/images/beam_linear_1024x2048.png");
useTexture.preload("/projects/easyfile-magnesifant.png");
useTexture.preload("/projects/atlash.ai.png");
useTexture.preload("/projects/sane-church.png");
