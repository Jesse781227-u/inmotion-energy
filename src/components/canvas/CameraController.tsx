"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { frameState, useExperienceStore } from "@/src/store/useExperienceStore";
import { SUN_POSITION } from "@/src/components/canvas/Zone1Surface";

type V3 = [number, number, number];
type Key = { p: number; pos: V3; look: V3 };

/** Centre of the inspection stage. */
export const STAGE: V3 = [0, -180, 90];

const keys: Key[] = [
  { p: 0, pos: [28, 18, 42], look: [-18, 8, 0] },
  { p: 0.2, pos: [27, 8, 41], look: [-9, 9.5, 0] },
  { p: 0.36, pos: [25, 1.6, 38], look: [-7, 5.5, 0] },
  { p: 0.4, pos: [24, 0, 37], look: [-7, 5, 0] },
  { p: 0.455, pos: [20, -8, 32], look: [4, 14, 4] },
  { p: 0.56, pos: [19, -17, 30], look: [-6, -11, 0] },
  { p: 0.74, pos: [15, -36, 27], look: [-6, -35, 0] },
  { p: 0.9, pos: [12, -52.5, 24], look: [-5, -53, 0] },
  { p: 1, pos: [12, -55, 22], look: [-5, -56.2, 0] },
];

/** Monotone cubic, so the camera never overshoots a held shot. */
function track(values: number[], times: number[]) {
  const slope = values.map((v, k) => {
    if (k === 0 || k === values.length - 1) return 0;
    const a = (v - values[k - 1]) / (times[k] - times[k - 1]);
    const b = (values[k + 1] - v) / (times[k + 1] - times[k]);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  return (t: number) => {
    let i = 0;
    while (i < times.length - 2 && t > times[i + 1]) i += 1;
    const h = times[i + 1] - times[i];
    const s = THREE.MathUtils.clamp((t - times[i]) / h, 0, 1);
    const s2 = s * s;
    const s3 = s2 * s;
    return (
      (2 * s3 - 3 * s2 + 1) * values[i] +
      (s3 - 2 * s2 + s) * h * slope[i] +
      (-2 * s3 + 3 * s2) * values[i + 1] +
      (s3 - s2) * h * slope[i + 1]
    );
  };
}

const times = keys.map((key) => key.p);
const pos = [0, 1, 2].map((axis) => track(keys.map((key) => key.pos[axis]), times));
const look = [0, 1, 2].map((axis) => track(keys.map((key) => key.look[axis]), times));

const haze = new THREE.Color("#9bb4c2");
const shallow = new THREE.Color("#0c4a5a");
const deep = new THREE.Color("#031d2b");
const { smoothstep, lerp, damp } = THREE.MathUtils;

/** Camera, fog, background and light, all from one damped progress value. */
export function CameraController() {
  const { camera, scene, size } = useThree();
  const target = useMemo(() => new THREE.Vector3(), []);
  const sway = useRef(new THREE.Vector2());
  const primed = useRef(false);
  const sun = useRef<THREE.DirectionalLight>(null);
  const lamp = useRef<THREE.SpotLight>(null);
  const fog = useMemo(() => new THREE.FogExp2("#9bb4c2", 0.0011), []);
  const sea = useMemo(() => new THREE.Color("#031d2b"), []);

  useLayoutEffect(() => {
    scene.fog = fog;
    return () => {
      scene.fog = null;
      scene.background = null;
    };
  }, [scene, fog]);

  useFrame(({ clock, pointer, gl }, delta) => {
    const dt = Math.min(delta, 0.05);
    const goal = useExperienceStore.getState().scrollProgress;
    if (!primed.current) {
      frameState.p = goal;
      primed.current = true;
    }
    frameState.p = damp(frameState.p, goal, 5, dt);
    frameState.time = clock.elapsedTime;
    sway.current.lerp(pointer, 1 - Math.exp(-2.2 * dt));

    const p = frameState.p;
    const wide = smoothstep(size.width / size.height, 0.8, 1.5);
    // Further off while the sheet is up, so the whole derrick clears the top.
    const back = 1 + (1 - wide) * lerp(0.75, 0.25, smoothstep(p, 0.3, 0.6)) + 0.16 * (1 - smoothstep(p, 0.01, 0.2));
    camera.position.set(
      pos[0](p) * back + sway.current.x * 1.1,
      pos[1](p) + sway.current.y * 0.35 * smoothstep(p, 0.34, 0.2),
      pos[2](p) * back,
    );
    // On narrow screens the subject is centred and lifted above the copy.
    target.set(lerp(-2.5 * smoothstep(p, 0.75, 0.95), look[0](p), wide), look[1](p) - (1 - wide) * lerp(0, 4, smoothstep(p, 0.2, 0.5)), look[2](p));
    camera.lookAt(target);
    if (camera instanceof THREE.PerspectiveCamera) {
      const lift = frameState.sheet * lerp(0.36, 0.06, wide) * (1 - smoothstep(p, 0.01, 0.2));
      camera.setViewOffset(size.width, size.height, 0, lift, size.width, size.height);
    }

    const cy = camera.position.y;
    const under = cy < 0;
    const depth = smoothstep(-cy, 4, 52);
    frameState.cameraY = cy;
    frameState.under = under ? 1 : 0;

    if (under) {
      sea.copy(shallow).lerp(deep, depth);
      fog.color.copy(sea);
      fog.density = lerp(0.024, 0.038, depth);
      scene.background = sea;
    } else {
      fog.color.copy(haze);
      fog.density = 0.0011;
      if (frameState.sky) scene.background = frameState.sky;
    }
    scene.environmentIntensity = under ? lerp(0.5, 0.1, depth) : 0.85;
    if (sun.current) sun.current.intensity = under ? lerp(1.7, 0.15, depth) : 2.8;
    if (lamp.current) {
      // The floodlight a survey ROV carries, beside the lens.
      lamp.current.position.set(camera.position.x - 1.5, cy + 1.6, camera.position.z);
      lamp.current.target.position.copy(target);
      lamp.current.target.updateMatrixWorld();
      lamp.current.intensity = smoothstep(-cy, 12, 34) * 460;
    }
    // Nothing that casts a shadow moves, so one shadow map lasts.
    if (gl.shadowMap.autoUpdate && frameState.time > 4) gl.shadowMap.autoUpdate = false;
  });

  return (
    <>
      <directionalLight
        ref={sun}
        position={SUN_POSITION}
        color="#fff2dc"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0006}
        shadow-normalBias={0.05}
        shadow-camera-left={-42}
        shadow-camera-right={42}
        shadow-camera-top={42}
        shadow-camera-bottom={-42}
        shadow-camera-near={20}
        shadow-camera-far={220}
      />
      <spotLight ref={lamp} color="#dff3ee" angle={0.62} penumbra={0.9} distance={70} decay={1.6} intensity={0} />
    </>
  );
}
