"use client";

import { useFrame } from "@react-three/fiber";
import { Sparkles, useGLTF, useTexture } from "@react-three/drei";
import { memo, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { SEABED } from "@/src/lib/geology";
import { projectPbr, usePbrSets, type PbrName } from "@/src/lib/pbr";
import { updateCaustics, withCaustics } from "@/src/shaders/causticsShader";
import { frameState } from "@/src/store/useExperienceStore";

const { smoothstep } = THREE.MathUtils;

/** Deterministic scatter, so every visit is identical. */
const scatter = (i: number, k: number) => {
  const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/**
 * Bubbles, instanced and moved in the vertex shader.
 *   uTime     seconds
 *   uOpacity  0 in air, fading again with depth
 */
function Bubbles({ count }: { count: number }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
        vertexShader: /* glsl */ `
          uniform float uTime; varying float vFade; varying vec3 vN;
          void main() {
            vec3 seed = instanceMatrix[3].xyz;
            float size = instanceMatrix[0][0];
            vec3 box = vec3(22.0, 30.0, 22.0);
            vec3 p = seed;
            p.y += uTime * 1.7 * (0.6 + fract(seed.x * 7.3));
            p.x += sin(uTime * 1.6 + seed.z) * 0.16;
            // Wrap around the camera so a few hundred instances fill the view.
            vec3 centre = cameraPosition - vec3(5.0, 0.0, 10.0);
            p = mod(p - centre, box) - box * 0.5 + centre;
            vec4 mv = viewMatrix * vec4(p, 1.0);
            vFade = smoothstep(20.0, 8.0, -mv.z) * smoothstep(1.5, 4.0, -mv.z) * step(p.y, -0.6) * step(${SEABED.toFixed(1)}, p.y);
            vN = mat3(viewMatrix) * position;
            mv.xyz += vN * size;
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uOpacity; varying float vFade; varying vec3 vN;
          void main() {
            vec3 n = normalize(vN);
            float rim = 1.0 - abs(n.z);
            // Bright rim from total internal reflection, plus a glint towards the surface.
            float glint = smoothstep(0.9, 0.98, dot(n, normalize(vec3(0.3, 0.8, 0.5))));
            gl_FragColor = vec4(vec3(0.5, 0.8, 0.85) * (0.03 + rim * rim * rim * 0.7 + glint * 0.8) * vFade * uOpacity, 1.0);
          }
        `,
      }),
    [],
  );

  useLayoutEffect(() => {
    if (!mesh.current) return;
    const matrix = new THREE.Matrix4();
    for (let i = 0; i < count; i += 1) {
      const size = 0.012 + scatter(i, 4) ** 4 * 0.06;
      matrix.makeScale(size, size, size).setPosition(scatter(i, 1) * 60, scatter(i, 2) * 60, scatter(i, 3) * 60);
      mesh.current.setMatrixAt(i, matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [count]);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );

  useFrame(() => {
    material.uniforms.uTime.value = frameState.time;
    material.uniforms.uOpacity.value = frameState.under * (1 - smoothstep(-frameState.cameraY, 20, 48) * 0.8);
  });
  return <instancedMesh ref={mesh} args={[geometry, material, count]} frustumCulled={false} />;
}

/**
 * Sunlight shafts: open cones from the surface along the refracted sun, added
 * to the water.
 *   uOpacity  fades in below the surface and out with depth
 */
function Shafts() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    const cone = new THREE.CylinderGeometry(1.2, 5.5, 46, 28, 1, true);
    cone.translate(0, -23, 0);
    return cone;
  }, []);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
        vertexShader: /* glsl */ `
          uniform float uTime; varying float vY; varying vec3 vN; varying vec3 vV; varying float vPulse; varying float vTop; varying float vAng;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vY = clamp(-position.y / 46.0, 0.0, 1.0);
            vTop = smoothstep(-0.2, -9.0, (modelMatrix * vec4(position, 1.0)).y);
            vAng = atan(position.z, position.x);
            vN = normalMatrix * normal; vV = -mv.xyz;
            vPulse = 0.55 + 0.45 * sin(uTime * 0.7 + modelMatrix[3].x * 1.7 + modelMatrix[3].z);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uOpacity; varying float vY; varying vec3 vN; varying vec3 vV; varying float vPulse; varying float vTop; varying float vAng;
          void main() {
            // Densest where the view passes through the middle of the cone; soft at its edge.
            float core = abs(dot(normalize(vN), normalize(vV)));
            float streak = 0.6 + 0.4 * sin(vAng * 7.0 + vPulse * 3.0) * sin(vAng * 3.0 - vPulse * 2.0);
            float a = core * core * core * core * (1.0 - vY) * (1.0 - vY) * vTop * streak;
            gl_FragColor = vec4(vec3(0.2, 0.5, 0.52) * a * vPulse * uOpacity, 1.0);
          }
        `,
      }),
    [],
  );
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  useFrame(() => {
    material.uniforms.uTime.value = frameState.time;
    material.uniforms.uOpacity.value = frameState.under * (1 - smoothstep(-frameState.cameraY, 14, 40)) * 0.1;
    if (group.current) group.current.visible = material.uniforms.uOpacity.value > 0.002;
  });
  return (
    <group ref={group}>
      {Array.from({ length: 26 }, (_, i) => (
        <mesh
          key={i}
          geometry={geometry}
          material={material}
          position={[scatter(i, 5) * 60 - 34, 4, scatter(i, 6) * 46 - 22]}
          rotation={[0.32 + scatter(i, 7) * 0.06, 0, -0.42 + scatter(i, 8) * 0.06]}
          scale={[0.5 + scatter(i, 9), 0.7 + scatter(i, 10) * 0.4, 0.5 + scatter(i, 9)]}
        />
      ))}
    </group>
  );
}

const sand = ["color", "normal", "roughness", "ao"].map((k) => `/textures/seabed_sand_${k}.jpg`);

/** Photographed rippled sand on a displaced bed. */
function Seabed({ caustic }: { caustic: { uTime: { value: number }; uCaustic: { value: number } } }) {
  const [map, normalMap, roughnessMap, aoMap] = useTexture(sand);
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(220, 220, 220, 220);
    geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position as THREE.BufferAttribute;
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i += 1) {
      const x = p.getX(i);
      const z = p.getZ(i);
      const swell = Math.sin(x * 0.06 + z * 0.045) * 0.7 + Math.sin(x * 0.13 - z * 0.17) * 0.35;
      // Bathymetric ripples, broken up so the crests wander.
      const ripple = Math.sin(x * 0.9 + z * 0.5 + Math.sin(z * 0.21) * 2.2 + Math.sin(x * 0.17) * 1.6) * 0.07;
      p.setY(i, SEABED + swell + ripple);
      uv.setXY(i, x / 7, z / 7);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);
  const material = useMemo(() => {
    [map, normalMap, roughnessMap, aoMap].forEach((t, i) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.colorSpace = i === 0 ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.needsUpdate = true;
    });
    return withCaustics(
      new THREE.MeshStandardMaterial({
        map,
        normalMap,
        roughnessMap,
        aoMap,
        normalScale: new THREE.Vector2(1.5, 1.5),
        roughness: 0.92,
      }),
      caustic,
    );
  }, [map, normalMap, roughnessMap, aoMap, caustic]);
  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
    },
    [geometry, material],
  );
  return <mesh geometry={geometry} material={material} receiveShadow />;
}

const DRACO = "/draco/";
/** Paint and PBR set for each named material of the subsea tree. */
const treePaint: Record<string, { color: string; set: PbrName; metal: number; rough: number }> = {
  Subsea_Tree_YEL: { color: "#a98530", set: "steel", metal: 0.1, rough: 0.7 },
  Paint_Yellow: { color: "#a98530", set: "steel", metal: 0.1, rough: 0.7 },
  Subsea_Tree_ORG: { color: "#8e4a22", set: "steel", metal: 0.1, rough: 0.7 },
  Paint_Orange: { color: "#8e4a22", set: "steel", metal: 0.1, rough: 0.7 },
  Subsea_Tree_METAL: { color: "#84898a", set: "steel", metal: 0.7, rough: 0.6 },
  Metal: { color: "#84898a", set: "steel", metal: 0.7, rough: 0.6 },
  Subsea_Tree_tubes: { color: "#8d9293", set: "steel", metal: 0.8, rough: 0.5 },
};
const treeOther = { color: "#3a4042", set: "steel" as PbrName, metal: 0.3, rough: 0.7 };

/** A subsea Christmas tree and a run of pipeline on the seabed. */
function SeabedEquipment({ caustic }: { caustic: { uTime: { value: number }; uCaustic: { value: number } } }) {
  const tree = useGLTF("/models/subsea_tree.glb", DRACO).scene;
  const pipe = useGLTF("/models/rusty_pipeline.glb", DRACO).scene;
  const pbr = usePbrSets();
  const { wellhead, line, materials } = useMemo(() => {
    const made = new Map<string, THREE.MeshStandardMaterial>();
    const dress = (source: THREE.Object3D, build: (old: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial) => {
      const clone = source.clone(true);
      clone.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const old = child.material as THREE.MeshStandardMaterial;
        if (!made.has(old.name)) made.set(old.name, build(old));
        child.material = made.get(old.name)!;
      });
      return clone;
    };
    const wellhead = dress(tree, (old) => {
      const { color, set, metal, rough } = treePaint[old.name] ?? treeOther;
      const material = new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, side: THREE.DoubleSide });
      return projectPbr(withCaustics(material, caustic), pbr, set, 1.6);
    });
    const line = dress(pipe, (old) => withCaustics(old.clone(), caustic));
    return { wellhead, line, materials: [...made.values()] };
  }, [tree, pipe, pbr, caustic]);
  useEffect(() => () => materials.forEach((m) => m.dispose()), [materials]);

  return (
    <>
      <primitive object={wellhead} position={[2.2, SEABED + 3.4, 7.5]} scale={6} rotation={[0, 0.75, 0]} />
      {[0, 1, 2].map((i) => (
        <primitive
          key={i}
          object={i === 0 ? line : line.clone()}
          position={[-4.5 - i * 4.35, SEABED + 1.2, 9.5 - i * 2.2]}
          scale={2.4}
          rotation={[0, Math.PI / 2 + 0.47, 0]}
        />
      ))}
    </>
  );
}

export const Zone2Underwater = memo(function Zone2Underwater({ density }: { density: number }) {
  const group = useRef<THREE.Group>(null);
  const caustic = useMemo(() => ({ uTime: { value: 0 }, uCaustic: { value: 0 } }), []);
  useFrame(() => {
    updateCaustics(caustic);
    // Hidden in air, so the water's mirror pass never draws it.
    if (group.current) group.current.visible = frameState.cameraY < 0;
  });
  return (
    <group ref={group}>
      <Seabed caustic={caustic} />
      <SeabedEquipment caustic={caustic} />
      <Shafts />
      <Bubbles count={Math.round(220 * density)} />
      <Sparkles
        count={Math.round(900 * density)}
        position={[0, -32, 8]}
        scale={[56, 56, 50]}
        size={2.2}
        speed={0.18}
        opacity={0.32}
        noise={0.6}
        color="#bfe0dd"
      />
    </group>
  );
});
