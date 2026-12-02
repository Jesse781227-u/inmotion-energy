import { useTexture } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";

const sets = ["steel", "corrugated", "concrete"] as const;
export type PbrName = (typeof sets)[number];
const urls = sets.flatMap((s) => ["color", "normal", "roughness"].map((k) => `/textures/rig/${s}_${k}.jpg`));
/** Mean linear luminance of each colour map, and repeats per world unit. */
const means = { steel: 0.72, corrugated: 0.33, concrete: 0.48 };
const repeats = { steel: 0.42, corrugated: 0.55, concrete: 0.22 };

export type PbrSets = Record<PbrName, { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture }>;

export function usePbrSets(): PbrSets {
  const textures = useTexture(urls);
  return useMemo(() => {
    textures.forEach((t, i) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.anisotropy = 4;
      t.colorSpace = i % 3 === 0 ? THREE.SRGBColorSpace : THREE.NoColorSpace;
      t.needsUpdate = true;
    });
    return Object.fromEntries(
      sets.map((name, i) => [
        name,
        { map: textures[i * 3], normalMap: textures[i * 3 + 1], roughnessMap: textures[i * 3 + 2] },
      ]),
    ) as PbrSets;
  }, [textures]);
}

/**
 * The models carry no texture coordinates, so photographed PBR sets are
 * projected along the world axes: one axis for flat steelwork, a three-way
 * blend for the round concrete columns.
 *   uPbrScale  texture repeats per world unit
 *   uPbrMean   inverse of the colour map's mean, so paint colour sets the hue
 *              and the photograph supplies the wear
 * Chains any shader patch already on the material (the caustics one).
 */
export function projectPbr<T extends THREE.MeshStandardMaterial>(material: T, all: PbrSets, name: PbrName, density = 1): T {
  const previous = material.onBeforeCompile.bind(material);
  const key = material.customProgramCacheKey();
  const round = name === "concrete";
  const set = all[name];
  material.onBeforeCompile = (shader, renderer) => {
    previous(shader, renderer);
    Object.assign(shader.uniforms, {
      uPbrColor: { value: set.map },
      uPbrNormal: { value: set.normalMap },
      uPbrRough: { value: set.roughnessMap },
      uPbrScale: { value: repeats[name] * density },
      uPbrMean: { value: 1 / means[name] },
    });
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vPbrW;\nvarying vec3 vPbrN;")
      .replace(
        "#include <fog_vertex>",
        "#include <fog_vertex>\nvPbrW = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvPbrN = mat3(modelMatrix) * objectNormal;",
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vPbrW; varying vec3 vPbrN;
        uniform sampler2D uPbrColor, uPbrNormal, uPbrRough; uniform float uPbrScale, uPbrMean;
        ${round ? "vec3 pbrB;" : "vec2 pbrUv, pbrDx, pbrDy; int pbrAxis;"}
        vec4 pbrTex(sampler2D t) {
          ${
            round
              ? "vec3 p = vPbrW * uPbrScale; return texture2D(t, p.zy) * pbrB.x + texture2D(t, p.xz) * pbrB.y + texture2D(t, p.xy) * pbrB.z;"
              : "return textureGrad(t, pbrUv, pbrDx, pbrDy);"
          }
        }`,
      )
      .replace(
        "#include <map_fragment>",
        `{
          vec3 a = abs(normalize(vPbrN));
          ${
            round
              ? "vec3 b = pow(a, vec3(6.0)); pbrB = b / (b.x + b.y + b.z);"
              : `vec3 q = vPbrW * uPbrScale; vec3 qx = dFdx(q), qy = dFdy(q);
          if (a.x > a.y && a.x > a.z) { pbrAxis = 0; pbrUv = q.zy; pbrDx = qx.zy; pbrDy = qy.zy; }
          else if (a.y > a.z) { pbrAxis = 1; pbrUv = q.xz; pbrDx = qx.xz; pbrDy = qy.xz; }
          else { pbrAxis = 2; pbrUv = q.xy; pbrDx = qx.xy; pbrDy = qy.xy; }`
          }
        }
        diffuseColor.rgb *= pbrTex(uPbrColor).rgb * uPbrMean;
        // Weathering at a larger scale than the tile, so it never reads as a repeat.
        float pbrStreak = texture2D(uPbrColor, vec2((vPbrW.x + vPbrW.z) * 0.31, vPbrW.y * 0.045)).g * uPbrMean;
        float pbrWorn = 1.0 - smoothstep(0.78, 1.04, pbrStreak);
        diffuseColor.rgb *= 1.0 - pbrWorn * 0.2;
        ${
          round
            ? `{
          // Splash zone: wet above the sea, marine growth below it.
          float edge = (pbrTex(uPbrColor).g * uPbrMean - 1.0) * 3.0;
          float wet = 1.0 - smoothstep(0.2, 1.5, vPbrW.y + edge);
          float growth = 1.0 - smoothstep(-0.5, 0.35, vPbrW.y + edge);
          vec3 weed = mix(vec3(0.055, 0.06, 0.03), vec3(0.2, 0.17, 0.1), smoothstep(0.85, 1.15, pbrTex(uPbrColor).g * uPbrMean));
          diffuseColor.rgb = mix(diffuseColor.rgb * (1.0 - wet * 0.5), weed, growth * 0.82);
        }`
            : "diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.15, 0.07, 0.035), pbrWorn * 0.26);"
        }`,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        "float roughnessFactor = clamp(roughness * (0.45 + pbrTex(uPbrRough).g) + pbrWorn * 0.2, 0.08, 1.0);",
      )
      .replace(
        "#include <metalnessmap_fragment>",
        "float metalnessFactor = metalness * (1.0 - pbrWorn * 0.6);",
      )
      .replace(
        "#include <normal_fragment_maps>",
        round
          ? `#include <normal_fragment_maps>
        {
          vec3 q = vPbrW * uPbrScale;
          vec3 tx = texture2D(uPbrNormal, q.zy).xyz * 2.0 - 1.0;
          vec3 ty = texture2D(uPbrNormal, q.xz).xyz * 2.0 - 1.0;
          vec3 tz = texture2D(uPbrNormal, q.xy).xyz * 2.0 - 1.0;
          vec3 bent = vec3(0.0, tx.y, tx.x) * pbrB.x + vec3(ty.x, 0.0, ty.y) * pbrB.y + vec3(tz.x, tz.y, 0.0) * pbrB.z;
          normal = normalize(normal + mat3(viewMatrix) * bent * 0.9);
        }`
          : `#include <normal_fragment_maps>
        {
          vec2 t = pbrTex(uPbrNormal).xy * 2.0 - 1.0;
          vec3 bent = pbrAxis == 0 ? vec3(0.0, t.y, t.x) : pbrAxis == 1 ? vec3(t.x, 0.0, t.y) : vec3(t.x, t.y, 0.0);
          normal = normalize(normal + mat3(viewMatrix) * bent * 0.9);
        }`,
      );
  };
  material.customProgramCacheKey = () => `${key}|pbr-${round}`;
  return material;
}
