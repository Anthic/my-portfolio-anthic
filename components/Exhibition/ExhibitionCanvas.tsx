"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import ExhibitionModel from "./ExhibitionModel";
import ExhibitionCameraRig from "./ExhibitionCameraRig";

type ExhibitionCanvasProps = {
  scrollProgress: number;
  onScreenHoverChange?: (hovered: boolean) => void;
};

function CanvasLoader() {
  return null;
}

export default function ExhibitionCanvas({
  scrollProgress,
  onScreenHoverChange,
}: ExhibitionCanvasProps) {
  return (
    <div className="relative w-full h-full bg-[#080808] overflow-hidden">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        camera={{
          position: [0, 18.0, 4.0],
          fov: 48,
          near: 0.1,
          far: 100,
        }}
        style={{ width: "100%", height: "100%" }}
      >
        <Suspense fallback={<CanvasLoader />}>
          <ExhibitionModel
            scrollProgress={scrollProgress}
            onScreenHoverChange={onScreenHoverChange}
          />
          <ExhibitionCameraRig scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
