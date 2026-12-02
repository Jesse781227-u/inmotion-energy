import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

type V3 = [number, number, number];
export type Lamp = { position: V3; size: number; color: string; power: number };

const up = new THREE.Vector3(0, 1, 0);

/** Deterministic so the platform is identical on every visit. */
function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function beam(a: V3, b: V3, radius: number, sides = 8) {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const direction = to.clone().sub(from);
  const geometry = new THREE.CylinderGeometry(radius, radius, direction.length(), sides, 1);
  geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(up, direction.normalize()));
  geometry.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  return geometry;
}

function box(w: number, h: number, d: number, x: number, y: number, z: number) {
  const geometry = new THREE.BoxGeometry(w, h, d);
  geometry.translate(x, y, z);
  return geometry;
}

function drum(r: number, h: number, x: number, y: number, z: number, axis: "x" | "y" | "z" = "y") {
  const geometry = new THREE.CylinderGeometry(r, r, h, 20);
  if (axis === "x") geometry.rotateZ(Math.PI / 2);
  if (axis === "z") geometry.rotateX(Math.PI / 2);
  geometry.translate(x, y, z);
  return geometry;
}

const merge = (list: THREE.BufferGeometry[]) => {
  const geometry = mergeGeometries(list.map((item) => item.toNonIndexed()))!;
  list.forEach((item) => item.dispose());
  return geometry;
};

/** A four-sided truss between two square sections. */
function truss(
  list: THREE.BufferGeometry[],
  base: V3,
  tip: V3,
  baseHalf: number,
  tipHalf: number,
  bays: number,
  chord: number,
  brace: number,
) {
  const axis = new THREE.Vector3(...tip).sub(new THREE.Vector3(...base)).normalize();
  const side = Math.abs(axis.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3().crossVectors(axis, up).normalize();
  const other = new THREE.Vector3().crossVectors(side, axis).normalize();
  const ring = (t: number): V3[] => {
    const half = THREE.MathUtils.lerp(baseHalf, tipHalf, t);
    const c = new THREE.Vector3(...base).lerp(new THREE.Vector3(...tip), t);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
      const p = c.clone().addScaledVector(side, a * half).addScaledVector(other, b * half);
      return [p.x, p.y, p.z] as V3;
    });
  };
  for (let i = 0; i < bays; i += 1) {
    const r0 = ring(i / bays);
    const r1 = ring((i + 1) / bays);
    for (let k = 0; k < 4; k += 1) {
      const n = (k + 1) % 4;
      list.push(beam(r0[k], r1[k], chord, 6));
      list.push(beam(r1[k], r1[n], brace, 5));
      list.push(i % 2 ? beam(r0[k], r1[n], brace, 5) : beam(r0[n], r1[k], brace, 5));
    }
  }
}

export function buildPlatform() {
  const rand = random(7);
  const jacket: THREE.BufferGeometry[] = [];
  const deck: THREE.BufferGeometry[] = [];
  const modules: THREE.BufferGeometry[] = [];
  const lattice: THREE.BufferGeometry[] = [];
  const lamps: Lamp[] = [];

  const warm = "#ffb35c";
  const white = "#fff0d6";
  const lamp = (position: V3, size = 0.085, color = warm, power = 3.4) => lamps.push({ position, size, color, power });

  /* Jacket: battered legs and X bracing down to the seabed. */
  const leg = (sx: number, sz: number, y: number): V3 => {
    const t = (7 - y) / 67;
    return [sx * (6.6 + t * 3.8), y, sz * (4.9 + t * 3.4)];
  };
  const corners: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  const levels = [7, 1.6, -9, -20, -32, -44, -54, -60.2];
  corners.forEach(([sx, sz]) => jacket.push(beam(leg(sx, sz, 8), leg(sx, sz, -61), 0.62, 18)));
  levels.forEach((y, i) => {
    corners.forEach(([sx, sz], k) => {
      const [nx, nz] = corners[(k + 1) % 4];
      if (i > 0) jacket.push(beam(leg(sx, sz, y), leg(nx, nz, y), 0.27, 12));
      if (i < levels.length - 1) {
        jacket.push(beam(leg(sx, sz, y), leg(nx, nz, levels[i + 1]), 0.24, 10));
        jacket.push(beam(leg(nx, nz, y), leg(sx, sz, levels[i + 1]), 0.24, 10));
      }
    });
  });
  // Conductors
  for (const x of [-1.6, 0, 1.6]) {
    for (const z of [-1, 1]) jacket.push(beam([x, 9, z], [x, -60.5, z], 0.24, 12));
  }
  // Riser and boat landing
  jacket.push(beam([7.3, 8, 2], [9.8, -60, 3.4], 0.2, 10));
  deck.push(box(6, 0.25, 1.6, 0, 1.9, 6.6));
  for (const x of [-2.8, -1.4, 0, 1.4, 2.8]) deck.push(beam([x, -0.6, 7.2], [x, 4.2, 7.2], 0.13, 8));

  /* Decks with plate girders, columns, rails. */
  const decks: { y: number; w: number; d: number }[] = [
    { y: 8, w: 18, d: 13.4 },
    { y: 11.6, w: 19.2, d: 14.4 },
    { y: 15.2, w: 16.4, d: 12.6 },
  ];
  decks.forEach(({ y, w, d }, i) => {
    deck.push(box(w, 0.24, d, 0, y, 0));
    deck.push(box(w, 0.5, 0.18, 0, y - 0.34, d / 2 - 0.2), box(w, 0.5, 0.18, 0, y - 0.34, -d / 2 + 0.2));
    deck.push(box(0.18, 0.5, d, w / 2 - 0.2, y - 0.34, 0), box(0.18, 0.5, d, -w / 2 + 0.2, y - 0.34, 0));
    for (let x = -w / 2 + 1.5; x < w / 2; x += 2.4) deck.push(box(0.14, 0.42, d, x, y - 0.3, 0));
    // handrails
    for (const z of [d / 2, -d / 2]) {
      for (const h of [0.5, 0.95]) deck.push(beam([-w / 2, y + h, z], [w / 2, y + h, z], 0.03, 4));
      for (let x = -w / 2; x <= w / 2; x += 1.2) deck.push(beam([x, y, z], [x, y + 0.95, z], 0.028, 4));
    }
    for (const x of [w / 2, -w / 2]) {
      for (const h of [0.5, 0.95]) deck.push(beam([x, y + h, -d / 2], [x, y + h, d / 2], 0.03, 4));
      for (let z = -d / 2; z <= d / 2; z += 1.2) deck.push(beam([x, y, z], [x, y + 0.95, z], 0.028, 4));
    }
    // columns and X braces up to the next level
    const next = decks[i + 1];
    if (next) {
      for (let x = -8; x <= 8; x += 4) {
        for (const z of [-6, 6]) deck.push(beam([x, y, z], [x, next.y, z], 0.17, 8));
        if (x < 8) {
          deck.push(beam([x, y, 6.1], [x + 4, next.y, 6.1], 0.08, 6));
          deck.push(beam([x, y, -6.1], [x + 4, next.y, -6.1], 0.08, 6));
        }
      }
      // process plant between decks
      for (let k = 0; k < 16; k += 1) {
        const x = -7.6 + rand() * 15.2;
        const z = -4.6 + rand() * 9.6;
        const h = 0.9 + rand() * 1.9;
        if (rand() > 0.5) modules.push(box(0.9 + rand() * 2.2, h, 0.8 + rand() * 1.5, x, y + h / 2 + 0.1, z));
        else modules.push(drum(0.32 + rand() * 0.45, 1.6 + rand() * 2.2, x, y + 0.95 + rand() * 1.1, z, rand() > 0.5 ? "x" : "z"));
      }
      for (let k = 0; k < 9; k += 1) {
        const py = y + 0.5 + rand() * 2.4;
        const pz = 4.6 + rand() * 2.1;
        lattice.push(beam([-8.6, py, pz], [8.6, py, pz], 0.06 + rand() * 0.07, 8));
      }
      // luminaires along the edges and inside
      for (let x = -8.4; x <= 8.4; x += 1.4) {
        lamp([x, next.y - 0.62, 6.5], 0.075, rand() > 0.4 ? warm : white, 3.8);
        lamp([x, next.y - 0.62, -6.5], 0.075);
      }
      for (let z = -5; z <= 5; z += 2) {
        lamp([8.9, next.y - 0.62, z], 0.075);
        lamp([-8.9, next.y - 0.62, z], 0.075);
      }
      for (let k = 0; k < 16; k += 1) lamp([-7.6 + rand() * 15, y + 0.8 + rand() * 2, -3 + rand() * 9], 0.06, white, 3);
    }
  });
  for (let x = -8; x <= 8; x += 2) lamp([x, 7.45, 6.4], 0.07);

  /* Accommodation block */
  const ax = -5.2;
  for (let floor = 0; floor < 4; floor += 1) {
    const y = 15.4 + floor * 1.35;
    const w = 5.6 - (floor === 3 ? 1.2 : 0);
    modules.push(box(w, 1.2, 8.4, ax, y + 0.6, 0));
    deck.push(box(w + 0.6, 0.12, 9, ax, y + 1.27, 0));
    for (let z = -3.8; z <= 3.8; z += 0.95) {
      if (rand() > 0.3) lamps.push({ position: [ax + w / 2 + 0.02, y + 0.68, z], size: 0.12, color: warm, power: 1.9 });
    }
    for (let x = -w / 2 + 0.5; x < w / 2; x += 0.9) {
      if (rand() > 0.25) lamps.push({ position: [ax + x, y + 0.68, 4.22], size: 0.13, color: rand() > 0.5 ? warm : white, power: 1.9 });
    }
  }

  /* Helideck */
  const heli = new THREE.CylinderGeometry(3.9, 3.9, 0.22, 8);
  heli.rotateY(Math.PI / 8);
  heli.translate(-8.4, 21.8, 1.4);
  deck.push(heli);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2;
    deck.push(beam([-8.4 + Math.cos(a) * 3.4, 21.7, 1.4 + Math.sin(a) * 3.4], [-6.2, 18.4, 1.4], 0.08, 5));
    for (let k = 0; k < 2; k += 1) {
      const b = a + (k / 2) * (Math.PI / 4);
      lamp([-8.4 + Math.cos(b) * 3.8, 22, 1.4 + Math.sin(b) * 3.8], 0.07, "#7dffc0", 2.2);
    }
  }

  /* Derrick and drill floor */
  deck.push(box(6.4, 0.3, 6.4, 3.4, 18.2, 0));
  for (const [x, z] of [[0.8, -2.8], [6, -2.8], [0.8, 2.8], [6, 2.8]]) deck.push(beam([x, 15.2, z], [x, 18.2, z], 0.18, 8));
  modules.push(box(2.6, 2, 2, 5, 16.4, 3.4), box(2, 1.8, 2.2, 1.6, 16.3, -3.4));
  truss(lattice, [3.4, 18.3, 0], [3.4, 31, 0], 2.1, 0.75, 9, 0.1, 0.055);
  deck.push(box(2, 0.2, 2, 3.4, 31.1, 0), drum(0.22, 12, 3.4, 24.6, 0));
  for (let i = 0; i <= 9; i += 1) {
    const h = 2.1 - (i / 9) * 1.35;
    const y = 18.5 + (i / 9) * 12.5;
    for (const [a, b] of corners) lamp([3.4 + a * h, y, b * h], 0.06, white, 2.8);
  }
  lamp([3.4, 31.6, 0], 0.13, "#ff3b2f", 5);

  /* Cranes */
  const crane = (x: number, z: number, tip: V3) => {
    deck.push(drum(0.55, 4.4, x, 17, z));
    modules.push(box(1.7, 1.5, 1.5, x, 19.9, z));
    truss(lattice, [x, 20.2, z], tip, 0.36, 0.16, 10, 0.06, 0.035);
    lattice.push(beam([x, 22.8, z], tip, 0.03, 4), beam([x, 20.4, z], [x, 22.8, z], 0.12, 6));
    lattice.push(beam(tip, [tip[0], tip[1] - 5.5, tip[2]], 0.022, 4));
    lamp(tip, 0.1, "#ff3b2f", 4);
  };
  crane(8.2, 4.6, [13.4, 29.2, 9]);
  crane(-0.6, -5, [-8.6, 28.6, -10]);

  /* Flare boom */
  truss(lattice, [8.6, 15.4, -3.4], [13.2, 23.4, -4], 0.75, 0.32, 9, 0.085, 0.045);
  lattice.push(beam([8.6, 15.6, -3.4], [13.3, 23.9, -4], 0.12, 8));
  deck.push(drum(0.3, 0.6, 13.3, 23.9, -4));

  /* Stair towers, flanking */
  for (let i = 0; i < 4; i += 1) {
    const y = 8 + i * 1.8;
    const flip = i % 2 ? 1 : -1;
    deck.push(beam([-9.9, y, -3 * flip], [-9.9, y + 1.8, 3 * flip], 0.14, 6));
    deck.push(beam([-9.9, y + 0.9, -3 * flip], [-9.9, y + 2.7, 3 * flip], 0.04, 4));
    lamp([-9.9, y + 1.5, 0], 0.06);
  }

  return {
    jacket: merge(jacket),
    deck: merge(deck),
    modules: merge(modules),
    lattice: merge(lattice),
    lamps,
  };
}
