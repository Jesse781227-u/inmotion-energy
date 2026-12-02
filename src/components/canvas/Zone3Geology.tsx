"use client";

import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { memo, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { BLOCK_FLOOR, BLOCK_FRONT, NOTCH, SEABED, WELL_FLOOR, seabedGlsl } from "@/src/lib/geology";
import { noiseGlsl } from "@/src/shaders/oceanShader";
import { oilFlowFragment, oilFlowVertex } from "@/src/shaders/oilFlowShader";
import { frameState } from "@/src/store/useExperienceStore";

const { smoothstep } = THREE.MathUtils;
const names = ["silt", "shale", "limestone", "sandstone"] as const;
const urls = names.flatMap((name) => [`/textures/strata/${name}-color.jpg`, `/textures/strata/${name}-nr.jpg`]);

/**
 * Cut rock. A standard PBR material whose colour, normal and roughness come
 * from whichever bed the fragment lies in.
 *   uColor[4], uNR[4]  silt, shale, limestone, sandstone (NR packs normal.xy, roughness)
 *   uTime              seconds, for the slow movement of oil in the pores
 *   uReveal            0 to 1 as the reservoir comes into view
 *   uCut               0 to 1 as the notch opens around the well
 */
function useRock() {
  const textures = useTexture(urls);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uReveal: { value: 0 }, uCut: { value: 0 } }),
    [],
  );
  const material = useMemo(() => {
    textures.forEach((t, i) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 1;
      t.colorSpace = i % 2 === 0 ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.needsUpdate = true;
    });
    const m = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, side: THREE.DoubleSide });
    m.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      names.forEach((_, i) => {
        shader.uniforms[`uC${i}`] = { value: textures[i * 2] };
        shader.uniforms[`uN${i}`] = { value: textures[i * 2 + 1] };
      });
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", "#include <common>\nvarying vec3 vW; varying vec3 vFace;")
        .replace(
          "#include <fog_vertex>",
          "#include <fog_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; vFace = normalize(mat3(modelMatrix) * objectNormal);",
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          /* glsl */ `#include <common>
          varying vec3 vW; varying vec3 vFace;
          uniform float uTime, uReveal, uCut;
          uniform sampler2D uC0, uC1, uC2, uC3, uN0, uN1, uN2, uN3;
          ${noiseGlsl}
          ${seabedGlsl}
          float gRough; vec3 gNR; float gOil; float gGas;
          // Depth within the layer cake: folded into an anticline, broken by a fault.
          float section(vec3 p, out float fault) {
            fault = p.x + 30.0 + (p.y - ${SEABED.toFixed(1)}) * -0.3;
            float throwY = fault < 0.0 ? -4.5 : 0.0;
            float deepen = smoothstep(${(SEABED - 4).toFixed(1)}, ${(SEABED - 34).toFixed(1)}, p.y);
            vec2 r = (p.xz - vec2(4.0, 12.0)) / vec2(30.0, 40.0);
            float dome = 13.0 * exp(-dot(r, r)) * mix(0.1, 1.0, deepen);
            float warp = sin(p.x * 0.045 + p.z * 0.03) * 1.4 + sin(p.x * 0.11 + p.y * 0.06 + p.z * 0.05) * 0.8 + (noise(p.xy * vec2(0.09, 0.14)) - 0.5) * 1.6;
            return ${SEABED.toFixed(1)} - p.y + (dome + warp) * smoothstep(0.0, 8.0, ${SEABED.toFixed(1)} - p.y) + throwY * deepen;
          }`,
        )
        .replace(
          "#include <map_fragment>",
          /* glsl */ `
          if (vW.y > seabedHeight(vW.xz)) discard;
          bool front = abs(vFace.z) > 0.5;
          if (front && vW.z > ${(BLOCK_FRONT - 0.05).toFixed(2)} && abs(vW.x - ${NOTCH.x.toFixed(1)}) < ${NOTCH.half.toFixed(1)} * uCut) discard;
          float fault; float s = section(vW, fault);
          vec2 tuv = vec2(front ? vW.x : vW.z, vW.y);
          vec2 uvA = tuv / 11.0;
          vec3 c;
          vec2 gx = dFdx(uvA), gy = dFdy(uvA);
          // Explicit gradients, so only the bed in view is sampled.
          if (s < 8.0) { c = textureGrad(uC0, uvA * 1.6, gx * 1.6, gy * 1.6).rgb * 1.2; gNR = textureGrad(uN0, uvA * 1.6, gx * 1.6, gy * 1.6).rgb; }
          else if (s < 32.0 || (s > 46.0 && s < 78.0)) {
            c = (textureGrad(uC1, uvA * 1.2, gx * 1.2, gy * 1.2).rgb * 3.4 * vec3(0.92, 0.98, 1.06) + 0.012) * (s < 32.0 ? 1.0 : 0.78);
            gNR = textureGrad(uN1, uvA * 1.2, gx * 1.2, gy * 1.2).rgb;
          } else if (s > 78.0 && s < 110.0) { c = textureGrad(uC3, uvA, gx, gy).rgb * vec3(1.2, 1.08, 0.9); gNR = textureGrad(uN3, uvA, gx, gy).rgb; }
          else { c = textureGrad(uC2, uvA, gx, gy).rgb * (s < 60.0 ? 1.15 : 0.8); gNR = textureGrad(uN2, uvA, gx, gy).rgb; }
          // Laminations follow the bedding.
          float lam = noise(vec2(tuv.x * 0.3, s * 4.0));
          bool fine = s > 8.0 && (s < 32.0 || (s > 46.0 && s < 78.0));
          c *= mix(0.82 + 0.36 * lam, 0.5 + 1.0 * lam, fine ? 1.0 : 0.0);
          float d0 = min(min(abs(s - 8.0), abs(s - 32.0)), min(abs(s - 46.0), min(abs(s - 78.0), abs(s - 110.0))));
          c *= 0.45 + 0.55 * smoothstep(0.0, 0.7, d0);
          c *= 0.45 + 0.55 * smoothstep(0.0, 0.6, abs(fault));
          // Trap: gas over oil over water, under the caprock.
          float sand = smoothstep(78.0, 78.6, s) * smoothstep(110.0, 109.4, s) * smoothstep(0.4, 1.6, fault);
          float contact = smoothstep(-143.4, -143.0, vW.y);
          gGas = sand * smoothstep(-131.2, -130.6, vW.y) * uReveal;
          gOil = sand * contact * uReveal * (1.0 - smoothstep(-131.2, -130.6, vW.y));
          float pores = gOil > 0.01 ? smoothstep(0.3, 0.7, noise(tuv * 12.0)) : 0.0;
          c = mix(c, c * mix(vec3(0.16, 0.085, 0.04), vec3(0.03, 0.016, 0.01), pores), gOil);
          c = mix(c, c * vec3(0.95, 1.08, 1.02), gGas);
          diffuseColor.rgb = c;
          gRough = mix(gNR.b, 0.16, gOil * pores);`,
        )
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor = clamp(gRough, 0.08, 1.0);")
        .replace(
          "#include <normal_fragment_maps>",
          /* glsl */ `
          vec2 bump = gNR.xy * 2.0 - 1.0;
          vec3 tangentW = front ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 0.0, 1.0);
          normal = normalize(normal + (viewMatrix * vec4(tangentW * bump.x + vec3(0.0, bump.y, 0.0), 0.0)).xyz * 1.3);`,
        )
        .replace(
          "#include <opaque_fragment>",
          /* glsl */ `
          float creep = gOil + gGas > 0.01 ? noise(tuv * 0.45 + vec2(uTime * 0.05, -uTime * 0.09)) * 0.65 + noise(tuv * 1.1 - vec2(uTime * 0.04, uTime * 0.06)) * 0.35 : 0.0;
          outgoingLight += vec3(0.5, 0.15, 0.02) * gOil * pow(creep, 2.5) * 1.0;
          outgoingLight += vec3(0.05, 0.12, 0.11) * gGas * (0.3 + creep * 0.6);
          outgoingLight += vec3(0.9, 0.38, 0.08) * gOil * smoothstep(0.5, 0.0, abs(vW.y + 143.0)) * 0.35;
          #include <opaque_fragment>`,
        );
    };
    m.customProgramCacheKey = () => "strata";
    return m;
  }, [textures, uniforms]);

  useEffect(() => () => material.dispose(), [material]);
  return { material, uniforms };
}

function Block() {
  const { material, uniforms } = useRock();
  const group = useRef<THREE.Group>(null);
  const left = useRef<THREE.Mesh>(null);
  const right = useRef<THREE.Mesh>(null);
  const back = useRef<THREE.Mesh>(null);
  const top = SEABED + 2;
  const height = top - BLOCK_FLOOR;
  const midY = (top + BLOCK_FLOOR) / 2;

  useFrame(() => {
    const cut = smoothstep(frameState.p, 0.49, 0.53);
    uniforms.uTime.value = frameState.time;
    uniforms.uReveal.value = smoothstep(frameState.p, 0.6, 0.7);
    uniforms.uCut.value = cut;
    const depth = Math.max(NOTCH.depth * cut, 0.001);
    const half = NOTCH.half * cut;
    left.current!.position.set(NOTCH.x - half, midY, BLOCK_FRONT - depth / 2);
    right.current!.position.set(NOTCH.x + half, midY, BLOCK_FRONT - depth / 2);
    left.current!.scale.x = right.current!.scale.x = depth;
    back.current!.position.set(NOTCH.x, midY, BLOCK_FRONT - depth);
    back.current!.scale.x = Math.max(half * 2, 0.001);
    for (const ref of [left, right, back]) ref.current!.visible = cut > 0.01;
    if (group.current) group.current.visible = frameState.p > 0.44 && frameState.p < 0.772;
  });

  return (
    <group ref={group}>
      <mesh material={material} position={[0, midY, BLOCK_FRONT]}>
        <planeGeometry args={[240, height]} />
      </mesh>
      <mesh ref={left} material={material} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1, height]} />
      </mesh>
      <mesh ref={right} material={material} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1, height]} />
      </mesh>
      <mesh ref={back} material={material}>
        <planeGeometry args={[1, height]} />
      </mesh>
    </group>
  );
}

/** Telescoping casing, cut open towards the camera, with glass tubing and flow inside. */
function Wellbore() {
  const group = useRef<THREE.Group>(null);
  const top = SEABED + 1;
  const strings = useMemo(
    () =>
      [
        { r: 1.5, floor: -72 },
        { r: 1.16, floor: -96 },
        { r: 0.86, floor: -122 },
        { r: 0.6, floor: WELL_FLOOR },
      ].map(({ r, floor }) => {
        // The opening spans 150 degrees centred on +z.
        const gap = (150 * Math.PI) / 180;
        const geometry = new THREE.CylinderGeometry(r, r, top - floor, 40, 1, true, gap / 2, Math.PI * 2 - gap);
        geometry.translate(0, (top + floor) / 2, 0);
        const shoe = new THREE.TorusGeometry(r + 0.03, 0.09, 8, 40, Math.PI * 2 - gap);
        shoe.rotateX(Math.PI / 2);
        shoe.rotateY(gap / 2 - Math.PI / 2);
        shoe.translate(0, floor, 0);
        return { geometry, shoe };
      }),
    [top],
  );
  const length = top - WELL_FLOOR + 4;
  const tube = useMemo(() => {
    const flow = new THREE.CylinderGeometry(0.26, 0.26, length, 24, 1, true);
    const glass = new THREE.CylinderGeometry(0.34, 0.34, length, 24, 1, true);
    for (const g of [flow, glass]) g.translate(0, top - length / 2, 0);
    return { flow, glass };
  }, [length, top]);
  const collars = useRef<THREE.InstancedMesh>(null);
  const materials = useMemo(
    () => ({
      casing: new THREE.MeshStandardMaterial({ color: "#a9b4b6", roughness: 0.42, metalness: 0.45, side: THREE.DoubleSide }),
      collar: new THREE.MeshStandardMaterial({ color: "#5c686c", roughness: 0.4, metalness: 0.8 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#dff4f4",
        transparent: true,
        opacity: 0.07,
        envMapIntensity: 0.5,
        roughness: 0.12,
        metalness: 0,
        depthWrite: false,
      }),
      flow: new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { uTime: { value: 0 }, uFlow: { value: 0 }, uFade: { value: 1 } },
        vertexShader: oilFlowVertex,
        fragmentShader: oilFlowFragment,
      }),
    }),
    [],
  );

  useEffect(() => {
    if (!collars.current) return;
    const m = new THREE.Matrix4();
    for (let i = 0; i < 14; i += 1) collars.current.setMatrixAt(i, m.makeTranslation(0, top - 3 - i * 5.8, 0));
    collars.current.instanceMatrix.needsUpdate = true;
  }, [top]);

  useEffect(
    () => () => {
      strings.forEach(({ geometry, shoe }) => {
        geometry.dispose();
        shoe.dispose();
      });
      tube.flow.dispose();
      tube.glass.dispose();
      Object.values(materials).forEach((m) => m.dispose());
    },
    [strings, tube, materials],
  );

  useFrame(() => {
    materials.flow.uniforms.uTime.value = frameState.time;
    materials.flow.uniforms.uFade.value = 1 - smoothstep(frameState.p, 0.735, 0.758);
    materials.flow.uniforms.uFlow.value = smoothstep(frameState.p, 0.52, 0.62);
    if (group.current) group.current.visible = frameState.p > 0.48 && frameState.p < 0.772;
  });

  return (
    <group ref={group} position={[NOTCH.x, 0, NOTCH.z]}>
      {strings.map(({ geometry, shoe }, i) => (
        <group key={i}>
          <mesh geometry={geometry} material={materials.casing} />
          <mesh geometry={shoe} material={materials.collar} />
        </group>
      ))}
      <mesh geometry={tube.flow} material={materials.flow} renderOrder={1} />
      <mesh geometry={tube.glass} material={materials.glass} renderOrder={2} />
      <instancedMesh ref={collars} args={[undefined, undefined, 14]} material={materials.collar}>
        <cylinderGeometry args={[0.41, 0.41, 0.42, 24]} />
      </instancedMesh>
    </group>
  );
}

export const Zone3Geology = memo(function Zone3Geology() {
  return (
    <>
      <Block />
      <Wellbore />
    </>
  );
});
