"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Html, useGLTF, useTexture } from "@react-three/drei";
import { Component, memo, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Water } from "three/examples/jsm/objects/Water.js";
import { projectPbr, usePbrSets, type PbrName } from "@/src/lib/pbr";
import { updateCaustics, withCaustics } from "@/src/shaders/causticsShader";
import { frameState } from "@/src/store/useExperienceStore";

const HDRI = "/hdr/marine_overcast.hdr";
const RIG = "/models/offshore_rig.glb";
/** A lighter copy, drawn only in the water's reflection. */
const RIG_MIRROR = "/models/offshore_rig_mirror.glb";
const rigs: { main: THREE.Object3D | null; mirror: THREE.Object3D | null } = { main: null, mirror: null };
const DRACO = "/draco/";
/** The model is in metres; the scene is about four metres to a unit. */
const RIG_SCALE = 0.25;
export const SUN_POSITION = new THREE.Vector3(80, 45, -60);

/**
 * three's Water, with an underside added. Seen from below, each ripple refracts
 * the view ray (n = 1.33): inside Snell's window it samples the sky HDRI, and
 * outside it there is total internal reflection of the deep.
 *   uSky    the same equirectangular HDRI that lights the scene
 *   uDeep   colour reflected outside the window
 */
const Ocean = memo(function Ocean({ resolution, skip }: { resolution: number; skip: number }) {
  const normals = useTexture("/textures/waternormals.jpg");
  const water = useMemo(() => {
    normals.wrapS = normals.wrapT = THREE.RepeatWrapping;
    normals.anisotropy = 4;
    normals.needsUpdate = true;
    const mesh = new Water(new THREE.PlaneGeometry(6000, 6000), {
      textureWidth: resolution,
      textureHeight: resolution,
      waterNormals: normals,
      sunDirection: SUN_POSITION.clone().normalize(),
      sunColor: 0xfff2dc,
      waterColor: 0x062b38,
      distortionScale: 3.2,
      side: THREE.DoubleSide,
      fog: true,
    });
    const { material } = mesh;
    material.uniforms.size.value = 3.2;
    material.uniforms.uSky = { value: null };
    material.uniforms.uDeep = { value: new THREE.Color("#0f5666") };
    material.fragmentShader = material.fragmentShader
      .replace(
        "uniform vec3 waterColor;",
        `uniform vec3 waterColor; uniform sampler2D uSky; uniform vec3 uDeep;
        vec3 skyAt(vec3 d) { return texture2D(uSky, vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1.0, 1.0)) * 0.31830989 + 0.5)).rgb; }`,
      )
      // The stock shader refreshes "eye" only while the camera is above the plane.
      .replace("vec3 worldToEye = eye-worldPosition.xyz;", "vec3 worldToEye = cameraPosition - worldPosition.xyz;")
      // Water reflects about 2% head on; the stock 30% reads as plastic.
      .replace("float rf0 = 0.3;", "float rf0 = 0.06;")
      .replace(
        "vec3 outgoingLight = albedo;",
        `vec3 outgoingLight = albedo;
        if (!gl_FrontFacing) {
          vec3 ray = -eyeDirection;
          vec3 n = -normalize(noise.xzy * vec3(0.8, 1.0, 0.8));
          vec3 t = refract(ray, n, 1.333);
          vec3 deep = uDeep * (0.5 + 0.9 * max(surfaceNormal.x + surfaceNormal.z, 0.0));
          if (dot(t, t) < 0.01) {
            outgoingLight = deep;
          } else {
            float window = smoothstep(0.64, 0.8, clamp(dot(ray, -n), 0.0, 1.0));
            float sun = pow(max(dot(t, sunDirection), 0.0), 60.0);
            vec3 sky = min(skyAt(t), vec3(4.0)) * vec3(0.34, 0.74, 0.78) + sunColor * vec3(0.75, 0.95, 0.85) * sun * 5.0;
            outgoingLight = mix(deep, sky, window);
          }
        }`,
      );
    mesh.rotation.x = -Math.PI / 2;
    const reflect = mesh.onBeforeRender;
    let frame = 0;
    mesh.onBeforeRender = (...args) => {
      frame += 1;
      if (frame > 8 && frame % skip !== 0) return;
      const { main, mirror } = rigs;
      const shown = main?.visible ?? false;
      if (main) main.visible = false;
      if (mirror) mirror.visible = true;
      reflect.apply(mesh, args);
      if (main) main.visible = shown;
      if (mirror) mirror.visible = false;
    };
    return mesh;
  }, [normals, resolution, skip]);

  useEffect(
    () => () => {
      water.geometry.dispose();
      water.material.dispose();
    },
    [water],
  );

  useFrame(() => {
    const { uniforms } = water.material;
    uniforms.time.value = frameState.time * 0.55;
    uniforms.uSky.value = frameState.sky;
  });
  return <primitive object={water} />;
});

type Finish = { color: string; set: PbrName; metal: number; rough: number };

const paint = (color: string, rough = 0.68, metal = 0.15): Finish => ({ color, set: "steel", rough, metal });
const sheet = (color: string): Finish => ({ color, set: "corrugated", rough: 0.75, metal: 0.15 });
/** Paint colour, PBR set and finish for each named material in the model. */
const finishes: Record<string, Finish> = {
  zincato: paint("#8b9294", 0.62, 0.75),
  rete: paint("#5d6466", 0.7, 0.6),
  Lamiera_rossa: sheet("#653a33"),
  Lamiera_rossa_logo: sheet("#653a33"),
  Lamiera_blu: sheet("#414f5a"),
  Lamiera_blu_scritta: sheet("#414f5a"),
  Lamiera_verde: sheet("#5b6763"),
  Lamiera_gialla: sheet("#957a45"),
  parete_bianca: paint("#c3c5c0"),
  Bianco: paint("#cdcfca", 0.6),
  struttura: paint("#8f7847"),
  struttura2: paint("#5f676a", 0.66, 0.35),
  inox: paint("#a3a9ab", 0.5, 0.85),
  serbatoi: paint("#b4b7b3", 0.55, 0.2),
  serbatoi_scritta: paint("#b4b7b3", 0.55, 0.2),
  eliporto: { color: "#3f5a4c", set: "concrete", metal: 0, rough: 0.9 },
  solaio: paint("#54595a", 0.85, 0.3),
  Pila: { color: "#85847d", set: "concrete", metal: 0, rough: 0.95 },
  gru_giallo: paint("#9c8146", 0.6),
  gru_rosso: paint("#75382f", 0.6),
  Scialuppa: paint("#c9541c", 0.45, 0),
  insegna: paint("#b9bcb8", 0.6),
  funi: paint("#33383a", 0.6, 0.6),
  container1F: paint("#7c3b2a"),
  container1P: sheet("#7c3b2a"),
  container2F: paint("#36546b"),
  container2P: sheet("#36546b"),
  container3F: paint("#8a8d87"),
  container3P: sheet("#8a8d87"),
  container4F: paint("#566a4d"),
  container4P: sheet("#566a4d"),
};
const other = paint("#7d8385", 0.65, 0.4);

function Rig() {
  const { scene } = useGLTF(RIG, DRACO);
  const mirrorScene = useGLTF(RIG_MIRROR, DRACO).scene;
  const pbr = usePbrSets();
  const caustic = useMemo(() => ({ uTime: { value: 0 }, uCaustic: { value: 0 } }), []);

  const { root, mirror, topside, materials } = useMemo(() => {
    const made = new Map<string, THREE.MeshStandardMaterial>();
    const build = (name: string) => {
      if (name === "vetro") return new THREE.MeshStandardMaterial({ color: "#0d1519", roughness: 0.08, metalness: 0.6 });
      if (name === "luce") return new THREE.MeshStandardMaterial({ color: "#f5ecd8", emissive: "#ffdca8", emissiveIntensity: 1.6 });
      const { color, set, metal, rough } = finishes[name] ?? other;
      const material = new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough });
      if (name === "Pila") withCaustics(material, caustic);
      return projectPbr(material, pbr, set);
    };
    const dress = (source: THREE.Object3D, shadow: boolean) => {
      const clone = source.clone(true);
      clone.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const { name } = child.material as THREE.Material;
        if (!made.has(name)) {
          const material = build(name);
          material.name = name;
          material.envMapIntensity = 1.4;
          made.set(name, material);
        }
        child.material = made.get(name)!;
        child.castShadow = shadow;
        child.receiveShadow = true;
      });
      return clone;
    };
    const main = dress(scene, true);
    const reflected = dress(mirrorScene, false);
    reflected.visible = false;
    const topside: THREE.Object3D[] = [];
    main.traverse((child) => {
      if (child instanceof THREE.Mesh && (child.material as THREE.Material).name !== "Pila") topside.push(child);
    });
    return { root: main, mirror: reflected, topside, materials: [...made.values()] };
  }, [scene, mirrorScene, pbr, caustic]);

  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);
  useEffect(() => {
    rigs.main = root;
    rigs.mirror = mirror;
    return () => {
      rigs.main = rigs.mirror = null;
    };
  }, [root, mirror]);

  const above = useRef(true);
  useFrame(({ gl }) => {
    updateCaustics(caustic);
    // Only the columns can be seen from below.
    const up = frameState.under === 0;
    if (up !== above.current) {
      above.current = up;
      topside.forEach((child) => (child.visible = up));
      if (up) gl.shadowMap.needsUpdate = true;
    }
  });

  return (
    <>
      <primitive object={root} scale={RIG_SCALE} />
      <primitive object={mirror} scale={RIG_SCALE} />
    </>
  );
}

/** Shown only when the model file is missing. No stand-in geometry is drawn. */
class ModelBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <Html center position={[0, 10, 0]}>
        <p className="w-72 rounded-lg bg-ink/90 p-4 text-sm text-bone">
          Add offshore_rig.glb to public/models to show the platform.
        </p>
      </Html>
    );
  }
}

/** Keeps the HDRI so it can be swapped for the sea colour below the surface. */
function SkyHandle() {
  const scene = useThree((state) => state.scene);
  const taken = useRef(false);
  useFrame(() => {
    if (!taken.current && scene.background instanceof THREE.Texture) {
      frameState.sky = scene.background;
      taken.current = true;
    }
  });
  useEffect(
    () => () => {
      frameState.sky = null;
    },
    [],
  );
  return null;
}

export const Zone1Surface = memo(function Zone1Surface({ reflection, skip }: { reflection: number; skip: number }) {
  return (
    <>
      <Environment files={HDRI} background environmentIntensity={0.85} backgroundIntensity={0.8} />
      <SkyHandle />
      <Ocean resolution={reflection} skip={skip} />
      <ModelBoundary>
        <Suspense fallback={null}>
          <Rig />
        </Suspense>
      </ModelBoundary>
    </>
  );
});
