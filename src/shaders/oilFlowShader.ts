import { noiseGlsl } from "@/src/shaders/oceanShader";

/**
 * Oil and gas climbing the production tubing.
 *   uTime  seconds
 *   uFlow  0 shut in, 1 producing; raises speed, brightness and the level reached
 *   uFade  0 hidden, 1 visible
 * vUv.y runs from the reservoir (0) to the wellhead (1).
 */
export const oilFlowVertex = /* glsl */ `
  varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  void main() {
    vUv = uv;
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const oilFlowFragment = /* glsl */ `
  uniform float uTime, uFlow, uFade;
  varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  ${noiseGlsl}
  void main() {
    if (vUv.y > uFlow * 1.02) discard;
    float y = vUv.y * 130.0 - uTime * 7.0;
    float swirl = noise(vec2(vUv.x * 5.0 + y * 0.12, y * 0.4)) * 0.6 + noise(vec2(vUv.x * 11.0, y * 1.3)) * 0.4;
    float facing = pow(max(dot(vN, vV), 0.0), 1.4);
    vec3 crude = mix(vec3(0.035, 0.012, 0.004), vec3(0.95, 0.32, 0.04), smoothstep(0.35, 0.85, swirl));
    // Gas comes out of solution as pressure drops, so bubbles grow towards the top.
    vec2 cell = vec2(vUv.x * 9.0, y * 0.9);
    vec2 id = floor(cell); vec2 f = fract(cell) - 0.5;
    float size = 0.12 + 0.28 * hash(id) * vUv.y;
    float bubble = smoothstep(size, size * 0.6, length(f + (hash(id + 7.0) - 0.5) * 0.4)) * step(0.55, hash(id + 3.0));
    vec3 col = crude * (0.4 + facing * 1.5);
    col += bubble * vec3(0.95, 0.72, 0.4) * (0.25 + 0.75 * facing);
    col += vec3(1.6, 0.6, 0.12) * smoothstep(0.02, 0.0, uFlow * 1.02 - vUv.y) * step(uFlow, 0.99);
    gl_FragColor = vec4(col, uFade);
  }
`;
