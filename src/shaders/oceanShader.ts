/** Value noise and fbm shared by the sky, ocean and rock shaders. */
export const noiseGlsl = /* glsl */ `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * noise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= 0.5; }
    return v;
  }
`;

/** Direction towards the sun; the directional light uses the same vector. */
export const SUN: [number, number, number] = [-0.62, 0.36, -0.42];

/** Daylight marine sky. Horizon is #87b5c9, matching the fog above the water. */
export const skyGlsl = /* glsl */ `
  const vec3 SUN = normalize(vec3(${SUN.join(", ")}));
  vec3 skyColor(vec3 d) {
    float h = max(d.y, 0.0);
    vec3 horizon = vec3(0.242, 0.462, 0.584);
    vec3 c = mix(horizon, vec3(0.055, 0.2, 0.4), smoothstep(0.0, 0.55, h));
    float s = max(dot(d, SUN), 0.0);
    c += vec3(1.0, 0.86, 0.66) * (pow(s, 7.0) * 0.28 + pow(s, 900.0) * 14.0);
    vec2 cp = d.xz / (h + 0.14);
    float cloud = smoothstep(0.5, 0.86, fbm(cp * vec2(0.5, 1.1) + 4.0)) * smoothstep(0.015, 0.16, d.y);
    return mix(c, vec3(0.72, 0.76, 0.78) + pow(s, 4.0) * vec3(0.5, 0.4, 0.28), cloud * 0.75);
  }
`;

/**
 * Ocean surface.
 *   uTime     seconds; drives the four Gerstner waves and the fine ripple
 *   uFog      fog colour, so the far water meets the horizon
 *   uDensity  exponential-squared fog density
 * Above: Fresnel blend of sky reflection and water body, sun glitter, and light
 * scattered through thin crests. Below: the bright window overhead.
 */
export const oceanVertex = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorld; varying vec3 vNorm;
  vec3 gerstner(vec2 p, vec2 dir, float len, float amp, inout vec3 n) {
    float k = 6.28318 / len;
    float f = k * (dot(dir, p) - sqrt(9.8 / k) * uTime * 0.75);
    n.xz -= dir * k * amp * cos(f);
    n.y -= k * amp * 0.6 * sin(f);
    return vec3(dir.x * amp * 0.6 * cos(f), amp * sin(f), dir.y * amp * 0.6 * cos(f));
  }
  void main() {
    vec3 p = position; vec3 n = vec3(0.0, 1.0, 0.0);
    vec2 q = position.xz;
    float near = exp(-length(q) * 0.012);
    p += gerstner(q, normalize(vec2(0.8, 0.6)), 19.0, 0.4 * near, n);
    p += gerstner(q, normalize(vec2(-0.5, 0.9)), 11.0, 0.2 * near, n);
    p += gerstner(q, normalize(vec2(1.0, -0.2)), 6.3, 0.1 * near, n);
    p += gerstner(q, normalize(vec2(0.2, 1.0)), 3.7, 0.05 * near, n);
    vWorld = p; vNorm = n;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }
`;

export const oceanFragment = /* glsl */ `
  uniform float uTime, uDensity; uniform vec3 uFog;
  varying vec3 vWorld; varying vec3 vNorm;
  ${noiseGlsl}
  ${skyGlsl}
  float ripple(vec2 p) {
    return fbm(p * 0.55 + vec2(uTime * 0.32, uTime * 0.2)) + 0.5 * fbm(p * 1.7 - vec2(uTime * 0.5, -uTime * 0.2));
  }
  void main() {
    vec3 toCam = cameraPosition - vWorld;
    float dist = length(toCam);
    vec3 v = toCam / dist;
    vec2 q = vWorld.xz;
    float e = 0.12 + dist * 0.004;
    float r0 = ripple(q);
    vec2 g = vec2(ripple(q + vec2(e, 0.0)) - r0, ripple(q + vec2(0.0, e)) - r0) / e;
    vec3 n = normalize(vNorm + vec3(-g.x, 0.0, -g.y) * 0.34 * exp(-dist * 0.008));
    vec3 col;
    if (gl_FrontFacing) {
      float fres = 0.02 + 0.98 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
      vec3 r = reflect(-v, n); r.y = abs(r.y);
      vec3 body = vec3(0.004, 0.045, 0.07);
      // Sunlight through the crest, strongest looking towards the sun.
      float through = pow(max(dot(v, -normalize(SUN + n * 0.5)), 0.0), 2.0) * smoothstep(-0.2, 0.7, vWorld.y);
      body += vec3(0.02, 0.22, 0.2) * (through * 0.9 + 0.12 * smoothstep(0.0, 0.7, vWorld.y));
      col = mix(body, skyColor(r) * 0.9, fres);
      col += vec3(1.0, 0.9, 0.72) * pow(max(dot(r, SUN), 0.0), 240.0) * 2.2;
      float foam = smoothstep(0.82, 1.02, r0) * smoothstep(0.2, 0.6, vWorld.y) * exp(-dist * 0.02);
      col += foam * vec3(0.42, 0.46, 0.48);
    } else {
      float up = pow(clamp(abs(v.y), 0.0, 1.0), 1.2);
      col = mix(vec3(0.005, 0.07, 0.1), vec3(0.28, 0.66, 0.7), up * (0.4 + 0.7 * r0));
    }
    float f = 1.0 - exp(-dist * dist * uDensity * uDensity);
    vec3 fogCol = gl_FrontFacing ? mix(uFog, skyColor(normalize(vec3(-v.x, 0.01, -v.z))), 0.8) : uFog;
    gl_FragColor = vec4(mix(col, fogCol, f), 1.0);
  }
`;
