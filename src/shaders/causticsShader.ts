import * as THREE from "three";
import { frameState } from "@/src/store/useExperienceStore";

/**
 * Animated caustics, projected straight down from the surface.
 *   uTime     seconds
 *   uCaustic  strength, faded out in air and below the seabed
 */
export const causticsGlsl = /* glsl */ `
  uniform float uTime; uniform float uCaustic;
  float causticLayer(vec2 p) {
    // Bright where two drifting wave fields cancel: thin, curved filaments.
    p += 0.45 * vec2(sin(p.y * 1.3 + uTime), cos(p.x * 1.1 - uTime * 0.8));
    float w = sin(p.x + uTime * 0.7) + sin(p.y * 1.2 - uTime * 0.5) + sin((p.x + p.y) * 0.8 + uTime * 0.4);
    return pow(1.0 - min(abs(w) * 0.55, 1.0), 5.0);
  }
  float causticPattern(vec2 p) {
    return causticLayer(p) * 0.6 + causticLayer(p.yx * 1.63 + 4.0) * 0.6 + causticLayer(p) * causticLayer(p.yx * 1.63 + 4.0) * 2.0;
  }
`;

export type CausticUniforms = { uTime: { value: number }; uCaustic: { value: number } };

/** Adds caustic light to a standard material, on upward and side faces. */
export function withCaustics<T extends THREE.MeshStandardMaterial>(material: T, uniforms: CausticUniforms): T {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vCausticW;\nvarying vec3 vCausticN;")
      .replace(
        "#include <fog_vertex>",
        `#include <fog_vertex>
        vCausticW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vCausticN = normalize(mat3(modelMatrix) * objectNormal);`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 vCausticW;\nvarying vec3 vCausticN;\n${causticsGlsl}`)
      .replace(
        "#include <opaque_fragment>",
        `if (uCaustic > 0.001 && vCausticW.y < 0.0) {
          float reach = exp(vCausticW.y * 0.05);
          float facing = 0.55 + 0.65 * max(normalize(vCausticN).y, 0.0);
          vec2 cp = vec2(vCausticW.x + vCausticW.y * 0.2, vCausticW.z + vCausticW.y * 0.62) * 1.15;
          outgoingLight += diffuseColor.rgb * vec3(0.5, 0.95, 0.9) * causticPattern(cp) * reach * facing * uCaustic;
        }
        #include <opaque_fragment>`,
      );
  };
  material.customProgramCacheKey = () => "caustics";
  return material;
}

export function updateCaustics(uniforms: CausticUniforms) {
  uniforms.uTime.value = frameState.time * 0.9;
  uniforms.uCaustic.value = frameState.under * 1.6;
}
