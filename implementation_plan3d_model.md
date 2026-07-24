# Implementation Plan - 3D Scroll-Driven Exhibition (Three.js / R3F / GSAP)

This plan outlines the architecture, mathematical camera trajectories, lighting system, and frame-by-frame scroll animation for the **Recent Works 3D Exhibition Scene** using `final-scene.glb` and `dikhololo_night_1k.hdr`.

---

## 1. Vision & Architecture Overview

The 3D gallery section serves as a cinematic transition right after **Skills & Expertise**. As the user scrolls down, a pinned 3D canvas smoothly transitions the camera through 5 keyframe poses, transforming a high top-down perspective of the "RECENT WORKS" header into an immersive, eye-level 3D gallery room covering the entire viewport.

```mermaid
graph TD
    A["Skills & Expertise Section"] -->|Scroll Down| B["Pinned 3D Exhibition Wrapper (GSAP ScrollTrigger)"]
    subgraph R3F ["React Three Fiber (R3F) Canvas"]
        C["HDRI Lighting Controller (dikhololo_night_1k.hdr)"]
        D["GLTF Model Loader (final-scene.glb)"]
        E["Camera Rig (PerspectiveCamera + Lerp Controller)"]
        F["Interactive UI Screen & Light Rays"]
    end
    B --> R3F
    E -->|Scroll Progress 0.00 - 0.20| K1["Keyframe 1: Top-Down Header (Image 1)"]
    E -->|Scroll Progress 0.20 - 0.45| K2["Keyframe 2: Overhead Bird's-Eye (Image 2)"]
    E -->|Scroll Progress 0.45 - 0.70| K3["Keyframe 3: High-Angle Isometric (Image 3)"]
    E -->|Scroll Progress 0.70 - 0.88| K4["Keyframe 4: Medium View + [VIEW CASE] UI (Image 4)"]
    E -->|Scroll Progress 0.88 - 1.00| K5["Keyframe 5: Wide Eye-Level Room Cover (Image 5)"]
```

---

## 2. Spatial & Camera Trajectory Diagram

### Camera Coordinates & Rotation Keyframes (5 Reference Poses)

```
[Top View (Image 1 & 2)]
         Y ▲ (High Altitude: Y = +18 to +25)
           │     ● Camera Keyframe 1 (Y: +24, Z: +4, Pitch: -85°)
           │     │
           │     ▼ (Scrolling Down)
           │     ● Camera Keyframe 2 (Y: +18, Z: +8, Pitch: -75°)
           │    /
           │   /
           │  /  ● Camera Keyframe 3 (Y: +11, Z: +15, Pitch: -45°)
           │ /  /
           │/  / ● Camera Keyframe 4 (Y: +5, Z: +20, Pitch: -20°)  --> UI: [ VIEW CASE ]
           └──────/───────────────────────► Z (Depth)
                 ● Camera Keyframe 5 (Y: +2.2, Z: +24, Pitch: -5°) --> 100% Fullscreen Viewport
```

### Detailed Keyframe Specification Table

| Stage | Image | Scroll Range ($p$) | Camera Position $(X, Y, Z)$ | Camera LookAt / Target $(X, Y, Z)$ | Pitch (X-Rot) | FOV | Scene Description & UI Overlays |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Stage 1** | **Image 1** | `0.00 - 0.20` | `(0, 24.0, 4.0)` | `(0, 2.0, -10.0)` | `-85°` | `45°` | Header title **"RECENT WORKS"** overlaid at top over dark banner; scene framing top screen frame. |
| **Stage 2** | **Image 2** | `0.20 - 0.45` | `(0, 18.0, 8.0)` | `(0, 1.5, -6.0)` | `-75°` | `48°` | Bird's-eye overhead view of dark tiled floor, projector cable line down center, floor stools visible at bottom. |
| **Stage 3** | **Image 3** | `0.45 - 0.70` | `(0, 11.0, 15.0)` | `(0, 1.2, -4.0)` | `-45°` | `50°` | High-angle perspective showing gallery screen centered, spotlight cone on floor, stools in foreground. |
| **Stage 4** | **Image 4** | `0.70 - 0.88` | `(0, 5.0, 20.0)` | `(0, 1.0, -2.0)` | `-20°` | `52°` | Camera drops near eye-level; dynamic floor prompt **`[ VIEW CASE ]`** fades in on spotlight target. |
| **Stage 5** | **Image 5** | `0.88 - 1.00` | `(0, 2.2, 24.0)` | `(0, 0.8, 0.0)` | `-5°` | `55°` | Wide-shot eye-level room view filling 100% of viewport. Screen wall, side walls, floor light strips glowing. |

---

## 3. Lighting & Environment Setup Diagram

The 3D environment relies on a dual lighting architecture: **Global HDRI Ambient** + **Local Spotlight & Emissive Accents**.

```
                           [ dikhololo_night_1k.hdr ]
                           (Environment HDRI - Intensity ~0.45)
                                       │
                                       ▼
        ┌─────────────────────────────────────────────────────────────┐
        │                     3D Gallery Room                         │
        │                                                             │
        │  [ Hanging Projector ] ────────► Spotlight Cone             │
        │                                 (Intensity: 3.5, Penumbra: 0.6)│
        │                                 Color: Warm White #fffdf5   │
        │                                        │                    │
        │                                        ▼                    │
        │  [ Display Screen Mesh ]        [ Floor Spotlight Pool ]    │
        │  (Video Texture / Frame)        ([ VIEW CASE ] UI Prompt)   │
        │                                                             │
        │  [ Left Floor Strip ]           [ Right Floor Strip ]       │
        │  (Emissive Mesh: White 2.5)     (Emissive Mesh: White 2.5)  │
        └─────────────────────────────────────────────────────────────┘
```

---

## 4. 3D Model (`final-scene.glb`) Mesh Hierarchy

```mermaid
graph LR
    GLTF["final-scene.glb"] --> RootNode["Scene Root"]
    RootNode --> ScreenMesh["Screen_Frame & Screen_Display (Custom Material / HTML Texture)"]
    RootNode --> ProjectorMesh["Projector_Body & Hanging_Cable"]
    RootNode --> FloorTiles["Floor_Grid (Dark Granite / Matte Reflection)"]
    RootNode --> SideWalls["Wall_Left & Wall_Right (Neutral Dark Texture)"]
    RootNode --> FloorStools["Stools_Cylindrical (Matte Concrete/Fabric)"]
    RootNode --> LightStrips["Floor_Edge_Strips (Emissive Material)"]
```

---

## 5. Technical Stack & Implementation Steps

### Phase 1: Dependencies Installation
- Install `three`, `@react-three/fiber`, `@react-three/drei`, `@types/three`.

### Phase 2: 3D Scene Components Development
- `ExhibitionCanvas.tsx`: R3F Canvas container with responsive viewport resize handling & WebGL renderer config (toneMapping, shadowMap).
- `ExhibitionModel.tsx`: Component loading `final-scene.glb`, applying HDRI environment map from `dikhololo_night_1k.hdr`, setting up shadows, spotlight cone, and emissive strips.
- `CameraRig.tsx`: Frame-loop controller utilizing GSAP `ScrollTrigger` scrub value to lerp camera position $(x, y, z)$ and camera lookAt target vector seamlessly.
- `ExhibitionOverlay.tsx`: Floating HTML header (**RECENT WORKS**) and floor action prompt (**`[ VIEW CASE ]`**) synchronized with camera keyframe progress.

### Phase 3: Page Integration & Smooth Scroll Pinning
- Integrate `<ExhibitionSection />` into `components/PortfolioPage.tsx` directly after `ScrollHijackSection`.
- Set container height to `500vh` to allow extended, silky-smooth scroll animation.

---

## User Review Required

> [!IMPORTANT]
> - **Scroll Height**: The 3D exhibition section will use a `500vh` scroll track to allow precise control over camera keyframes.
> - **Libraries to Add**: We will install `three`, `@react-three/fiber`, and `@react-three/drei` to render the R3F canvas smoothly within Next.js App Router.

## Open Questions
- Do you have a specific video URL or dynamic project images you'd like to display inside the 3D screen frame, or should we set up a dynamic slideshow/video stream texture player?
