"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Bloom, EffectComposer, N8AO, SMAA, ToneMapping } from "@react-three/postprocessing";
import { Effect, ToneMappingMode } from "postprocessing";
import { Suspense, useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { CameraController } from "@/src/components/canvas/CameraController";
import { Zone1Surface } from "@/src/components/canvas/Zone1Surface";
import { Zone2Underwater } from "@/src/components/canvas/Zone2Underwater";
import { frameState } from "@/src/store/useExperienceStore";

/**
 * Screen-space refraction under water.
 *   uWobble  seconds
 *   uAmount  0 in air and rock, 1 in the water column
 */
class UnderwaterEffect extends Effect {
  constructor() {
    super(
      "UnderwaterEffect",
      /* glsl */ `
        uniform float uWobble; uniform float uAmount;
        void mainUv(inout vec2 uv) {
          uv += vec2(sin(uv.y * 16.0 + uWobble * 1.1), cos(uv.x * 14.0 + uWobble * 0.9)) * 0.0016 * uAmount;
        }
        void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
          float edge = smoothstep(0.35, 0.95, length(uv - 0.5));
          outputColor = vec4(inputColor.rgb * (1.0 - edge * 0.4 * uAmount), inputColor.a);
        }
      `,
      { uniforms: new Map([["uWobble", new THREE.Uniform(0)], ["uAmount", new THREE.Uniform(0)]]) },
    );
  }

  override update() {
    this.uniforms.get("uWobble")!.value = frameState.time;
    this.uniforms.get("uAmount")!.value = frameState.under;
  }
}

function Underwater() {
  const effect = useMemo(() => new UnderwaterEffect(), []);
  useEffect(() => () => effect.dispose(), [effect]);
  return <primitive object={effect} dispose={null} />;
}

/** Compiles every zone's shaders before the scene is shown, so scrolling never stalls on one. */
function Ready({ onReady }: { onReady: () => void }) {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    let live = true;
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType });
    const frame = requestAnimationFrame(() => {
      const previous = gl.getRenderTarget();
      // Programs differ between the screen and the composer's buffer; match the latter.
      gl.setRenderTarget(target);
      const compiled = gl.compileAsync(scene, camera);
      gl.setRenderTarget(previous);
      void compiled.then(() => live && onReady());
    });
    return () => {
      live = false;
      cancelAnimationFrame(frame);
      target.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene, camera]);
  return null;
}

/** Integrated and mobile GPUs start on the light tier. */
function isLightGpu(gl: THREE.WebGLRenderer) {
  const context = gl.getContext();
  const info = context.getExtension("WEBGL_debug_renderer_info");
  const name = info ? String(context.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  return /Intel|Mali|Adreno|PowerVR|SwiftShader|Basic Render|Microsoft/i.test(name) && !/Arc/i.test(name);
}

export default function SceneContainer({
  active,
  quality,
  onReady,
}: {
  active: boolean;
  quality: "low" | "high";
  onReady: () => void;
}) {
  const [tier, setTier] = useState(quality);
  const [dpr, setDpr] = useState(1);
  const high = tier === "high";
  const reflection = high ? 1024 : 384;
  // Light GPUs refresh the reflection every second frame.
  const skip = high ? 1 : 2;

  useEffect(() => setDpr(Math.min(window.devicePixelRatio, quality === "high" ? 1.5 : 1.25)), [quality]);

  return (
    <Canvas
      shadows="percentage"
      dpr={dpr}
      camera={{ position: [28, 18, 42], fov: 36, near: 0.4, far: 3000 }}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false, powerPreference: "high-performance", stencil: false }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        if (isLightGpu(gl)) {
          setTier("low");
          setDpr(0.85);
        }
      }}
    >
      <PerformanceMonitor
        onIncline={() => setDpr((value) => Math.min(high ? 2 : 1, window.devicePixelRatio, value + 0.15))}
        onDecline={() => setDpr((value) => Math.max(high ? 1 : 0.7, value - 0.15))}
        onFallback={() => {
          setDpr(0.75);
          setTier("low");
        }}
        flipflops={3}
      />
      <CameraController />
      <Suspense fallback={null}>
        <Zone1Surface reflection={reflection} skip={skip} />
        <Zone2Underwater density={high ? 1 : 0.5} />
        <Ready onReady={onReady} />
      </Suspense>
      {high ? (
        <EffectComposer multisampling={4}>
          <N8AO aoRadius={2} intensity={1.5} quality="medium" />
          <Underwater />
          <Bloom mipmapBlur luminanceThreshold={1.1} intensity={0.4} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      ) : (
        <EffectComposer multisampling={0}>
          <N8AO aoRadius={2} intensity={1.5} quality="performance" halfRes />
          <Underwater />
          <Bloom mipmapBlur luminanceThreshold={1.1} intensity={0.4} levels={5} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          <SMAA />
        </EffectComposer>
      )}
    </Canvas>
  );
}
