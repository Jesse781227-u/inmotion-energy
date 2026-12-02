# CLAUDE.md — Offshore Oil & Gas 3D Interactive Experience

## 1. Project Identity & Core Goal
We are building a photorealistic, 60fps interactive 3D web experience for an Offshore Oil & Gas company. The user scrolls vertically through four seamless depth zones—starting at an offshore platform above the ocean, submerging underwater past subsea infrastructure, descending into subterranean geological strata to visualize hydrocarbon extraction, and transitioning into an interactive exploded-view CAD inspector for downhole/subsea tools and machinery.

## 2. Official Documentation, Shader References & Asset Sources
Use these exact references for API syntax, GLSL shader patterns, and 3D asset pipelines:
- **Three.js Core & WebGL Examples:**
  - Docs: https://threejs.org
  - Ocean & Water Shaders Reference: https://threejs.org
  - Post-Processing & Clipping Reference: https://threejs.org
- **React Three Fiber Ecosystem:**
  - R3F Docs: https://pmnd.rs
  - Drei Helpers (`<Environment>`, `<Html>`, `<Sparkles>`, `useGLTF`): https://pmnd.rs
  - Postprocessing (`<EffectComposer>`, `<Bloom>`, `<DepthOfField>`): https://pmnd.rs
- **Custom GLSL Shaders (Caustics, Waves, Hydrocarbon Flow):**
  - The Book of Shaders: https://thebookofshaders.com
  - Maxime Heckel's Shader & R3F Guides (Caustics, Volumetric Light, Refraction): https://maximeheckel.com
- **Scroll Choreography:**
  - GSAP ScrollTrigger Docs: https://gsap.com
- **3D Models & PBR Texture Pipelines:**
  - glTF-Transform (Draco/KTX2 CAD optimization): https://gltf-transform.dev
  - PBR Geological Textures (Sandstone, Shale, Limestone, Rock): https://polyhaven.com & https://ambientcg.com
  - Oil & Gas CAD/3D Model Sourcing: https://sketchfab.com & https://turbosquid.com

## 3. Tech Stack & Packages
- **Framework:** React 18+ (Vite or Next.js App Router with `'use client'` on 3D components)
- **3D Engine:** `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `postprocessing`
- **Animation & Scroll:** `gsap` (with `ScrollTrigger`), `lenis` (smooth scroll)
- **State Management:** `zustand` (lightweight store for scroll progress, active depth zone, selected tool, and explosion factor `0 -> 1`)
- **Styling & HUD:** Tailwind CSS + Lucide Icons (industrial telemetry UI overlay)

## 4. Directory Architecture
Enforce strict separation between 3D scene logic, custom GLSL shaders, Zustand state, and HTML UI overlays:

src/
├── components/
│   ├── canvas/
│   │   ├── SceneContainer.tsx      # Main R3F <Canvas>, toneMapping, post-processing, camera rig
│   │   ├── Zone1Surface.tsx        # Offshore platform, sky/HDRI, custom GLSL ocean wave surface
│   │   ├── Zone2Underwater.tsx     # Subsea jacket, risers, caustics, volumetric light shafts, bubbles
│   │   ├── Zone3Geology.tsx        # Cross-section rock strata, reservoir pocket, upward oil flow shader
│   │   ├── Zone4Machinery.tsx      # Studio lighting stage, GLB loader, exploded-view vector solver
│   │   └── CameraController.tsx    # Maps scroll progress & zone overrides to smooth camera keyframes
│   └── ui/
│       ├── TelemetryHUD.tsx        # Live depth meter (+30m to -2,500m), pressure/temp readouts
│       ├── MachineryControls.tsx   # Tool selector, Explode View slider/toggle, component callouts
│       └── LoaderOverlay.tsx       # Asset loading progress bar
├── shaders/
│   ├── oceanShader.ts              # Gerstner waves + Fresnel sun reflection + subsurface scattering
│   ├── causticsShader.ts           # Animated underwater caustic projection
│   └── oilFlowShader.ts            # Animated hydrocarbon extraction flow inside wellbore casing
├── store/
│   └── useExperienceStore.ts       # Global state (scrollProgress, activeZone, explodeAmount, activeTool)
└── assets/
    └── models/                     # Draco-compressed .glb files (rig, BOP, drill_bit, christmas_tree)

## 5. The 4-Zone Vertical Scroll Specification
Map normalized scroll progress (`0.0` to `1.0`) to world Y-coordinates and environmental transitions:

### Zone 1: Above Surface (`Y: +40` to `Y: 0` | Scroll `0.00 - 0.25`)
- **Visuals:** Offshore platform superstructure standing on animated ocean waves. Realistic atmospheric lighting (`THREE.ACESFilmicToneMapping`, directional sunlight, HDRI reflections).
- **Waterline Crossing (`Y = 0`):** Smoothly interpolate scene background and exponential fog from bright marine horizon (`#87b5c9`) to deep ocean teal (`THREE.FogExp2('#032233', 0.032)`) as camera Y crosses `0`. Enable underwater post-processing bloom/distortion below `Y = 0`.

### Zone 2: Underwater Submersion (`Y: 0` to `Y: -60` | Scroll `0.25 - 0.50`)
- **Visuals:** Steel jacket legs, marine risers, and umbilical cables descending into the water column.
- **Atmosphere:** Animated caustic light projections on subsea structures, subtle god-ray light shafts near the upper water column, and an `InstancedMesh` particle system of rising bubbles and drifting marine snow.
- **Seabed (`Y = -60`):** Textured seabed terrain with a subsea wellhead and Blowout Preventer (BOP) stack.

### Zone 3: Subterranean Geological Strata (`Y: -60` to `Y: -140` | Scroll `0.50 - 0.75`)
- **Visuals:** A 3D geological cross-section cutaway block showing distinct sedimentary layers (seabed silt, impermeable shale caprock, porous reservoir sandstone, and dark crude oil/natural gas trap) using PBR normal/roughness maps.
- **Extraction Visualization:** Steel wellbore casing penetrating all layers down to the reservoir. Use a custom GLSL shader / animated particles inside a semi-transparent cutaway section of the production tubing to show oil and gas flowing upward toward the rig.

### Zone 4: Machinery & Exploded-View Inspector (`Y: -180` or Dedicated Studio Stage | Scroll `0.75 - 1.00`)
- **Stage Transition:** Transition camera into a dark, high-contrast studio inspection environment (`<Environment preset="city" />`, rim lighting, contact shadows) showcasing oilfield tools & machinery (e.g., Tricone Drill Bit, Subsea Christmas Tree, Downhole ESP Pump).
- **Exploded-View Algorithm:**
  - On `.glb` load, traverse `scene.traverse((child) => ...)` and store each mesh's original `initialPosition` in `userData`.
  - Compute each sub-mesh's `explosionVector` dynamically from the assembly's bounding-box center (or read custom Blender empty/attribute offsets if present).
  - In `useFrame`, smoothly `lerp` each mesh's position between `initialPosition` and `initialPosition + explosionVector * explodeAmount`.
  - Render `<Html distanceFactor={10}>` interactive hotspot pins attached to key internal sub-assemblies that open technical specification cards when clicked.

## 6. Strict Photorealism Rules (NO Cartoon / Primitive Geometry)
1. **Zero Primitive Hero Models:** NEVER build oil rigs, drill bits, valves, or subsea equipment out of `BoxGeometry` or `CylinderGeometry`. Load real, textured `.glb` assets from `/public/models/` using `useGLTF`.
2. **Mandatory Image-Based Lighting (IBL):** Never rely on `ambientLight` or flat `directionalLight` alone. Load a real `.hdr` environment map (`<Environment files="/hdr/marine_overcast.hdr" background />`) for physically accurate metallic reflections on wet steel and machinery.
3. **Real Water & Underwater Optics:**
   - Use `three/examples/jsm/objects/Water.js` driven by a tiled `waternormals.jpg` normal map for realistic surface ripples and sky reflections, never a custom low-poly vertex wave plane.
   - Underwater, combine `THREE.FogExp2('#041e2b', 0.045)`, volumetric spotlight cones (`SpotLight` with `volumetric` / additive light-shaft cones), and projected caustic textures.
4. **PBR Materials Only:** Every procedural surface (seabed, geological rock strata) must use `MeshStandardMaterial` or `MeshPhysicalMaterial` with loaded `map`, `normalMap`, `roughnessMap`, and `aoMap` textures, never flat hex colors.
5. **Cinematic Post-Processing:** Always wrap the scene in `<EffectComposer multisampling={4}>` with `<N8AO />` (for realistic crevice shadows on machinery), `<Bloom mipmapBlur luminanceThreshold={1.1} />`, and `<ToneMapping mode={ToneMappingMode.ACES_FILMIC} />`.
