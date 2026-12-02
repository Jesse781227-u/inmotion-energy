import * as THREE from "three";
import { mergeGeometries, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { ToolId } from "@/src/data/tools";

type V3 = [number, number, number];

const merge = (list: THREE.BufferGeometry[]) => {
  const flat = list.map((g) => (g.index ? g.toNonIndexed() : g));
  const merged = mergeGeometries(flat)!;
  flat.forEach((g) => g.dispose());
  list.forEach((g) => g.dispose());
  return merged;
};
const cyl = (r: number, h: number, at: V3 = [0, 0, 0], axis: "x" | "y" | "z" = "y", rTop = r, sides = 40) => {
  const g = new THREE.CylinderGeometry(rTop, r, h, sides);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  return g.translate(...at);
};
const box = (w: number, h: number, d: number, at: V3 = [0, 0, 0]) => new THREE.BoxGeometry(w, h, d).translate(...at);
const lathe = (points: [number, number][], sides = 56) =>
  toCreasedNormals(new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), sides), 0.5);
/** Cylinder wall open over an angle, to show what is inside. */
const shell = (r: number, h: number, open: number, at: V3 = [0, 0, 0]) =>
  new THREE.CylinderGeometry(r, r, h, 48, 1, true, open / 2, Math.PI * 2 - open).translate(...at);

function palette() {
  const metal = (color: string, roughness: number, metalness = 1) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, side: THREE.DoubleSide });
  return {
    steel: metal("#9aa5a8", 0.32, 0.95),
    polished: metal("#e3e9ea", 0.1),
    dark: metal("#2c363b", 0.42, 0.75),
    carbide: metal("#c9ced0", 0.24),
    brass: metal("#c6963f", 0.28),
    yellow: new THREE.MeshPhysicalMaterial({ color: "#f2a91c", roughness: 0.4, metalness: 0.1, clearcoat: 0.5 }),
    orange: new THREE.MeshPhysicalMaterial({ color: "#f97316", roughness: 0.4, metalness: 0.1, clearcoat: 0.5 }),
    rubber: metal("#16191b", 0.8, 0),
  };
}
type Palette = ReturnType<typeof palette>;

function tricone(m: Palette, add: Add) {
  // API pin: tapered thread over a shoulder
  const pin: [number, number][] = [[0.16, 1.55]];
  for (let i = 0; i <= 22; i += 1) pin.push([0.4 + i * 0.0085 + (i % 2 ? 0.035 : 0), 2.5 - i * 0.04]);
  pin.push([0.6, 1.58], [0.16, 1.55]);
  pin[0] = [0.16, 2.5];
  add("pin", lathe(pin), m.polished, [0, 1.3, 0]);
  add("shank", lathe([[0.16, 1.58], [0.86, 1.58], [0.9, 1.5], [0.9, 1.0], [0.82, 0.86], [0.82, 0.5], [0.95, 0.2], [0.2, 0.1], [0.16, 1.58]]), m.steel, [0, 0.45, 0]);

  for (let i = 0; i < 3; i += 1) {
    const a = (i / 3) * Math.PI * 2 + 0.3;
    const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
    const out = (amount: number, drop = 0): V3 => [dir.x * amount, drop, dir.z * amount];

    // Leg with its shirttail
    const profile = new THREE.Shape();
    profile.absarc(0, 0, 0.9, -0.52, 0.52, false);
    profile.absarc(0, 0, 0.5, 0.36, -0.36, true);
    profile.closePath();
    const leg = new THREE.ExtrudeGeometry(profile, { depth: 1.25, steps: 8, curveSegments: 14, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.06, bevelSegments: 3 });
    leg.rotateX(Math.PI / 2).translate(0, 0.42, 0);
    const lp = leg.attributes.position as THREE.BufferAttribute;
    for (let k = 0; k < lp.count; k += 1) {
      // Shirttail: narrows towards the cone.
      const t = THREE.MathUtils.clamp((0.42 - lp.getY(k)) / 1.25, 0, 1);
      lp.setZ(k, lp.getZ(k) * (1 - t * t * 0.42));
    }
    leg.rotateY(-a);
    add(`leg_${i}`, toCreasedNormals(leg, 0.7), m.steel, out(0.75, 0.1));

    // Cone axis points inwards and down.
    const axis = dir.clone().multiplyScalar(-0.84).add(new THREE.Vector3(0, -0.54, 0)).normalize();
    const base = dir.clone().multiplyScalar(0.78).add(new THREE.Vector3(0, -0.72, 0));
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis);
    const place = (g: THREE.BufferGeometry) => g.applyQuaternion(turn).translate(base.x, base.y, base.z);

    add(`bearing_${i}`, place(merge([cyl(0.25, 0.5, [0, 0.2, 0]), cyl(0.14, 0.3, [0, 0.55, 0])])), m.polished, out(0.85, -0.55));
    add(`seal_${i}`, place(new THREE.TorusGeometry(0.31, 0.05, 14, 48).rotateX(Math.PI / 2).translate(0, 0.02, 0)), m.rubber, out(1.15, -0.8));

    // Cone with rows of inserts
    const body = lathe([[0.3, 0], [0.64, 0.02], [0.7, 0.12], [0.6, 0.36], [0.5, 0.42], [0.4, 0.64], [0.28, 0.72], [0.14, 0.9], [0, 0.94]]);
    const teeth: THREE.BufferGeometry[] = [];
    for (const [r, y, n, lean, size] of [[0.69, 0.16, 18, 1.25, 0.075], [0.53, 0.4, 14, 1.0, 0.08], [0.34, 0.68, 9, 0.8, 0.08], [0.12, 0.9, 4, 0.4, 0.07]]) {
      for (let k = 0; k < n; k += 1) {
        const t = (k / n) * Math.PI * 2;
        const tooth = mergeGeometries([cyl(size, 0.12, [0, 0.03, 0], "y", size, 10).toNonIndexed(), new THREE.SphereGeometry(size, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, 0.09, 0).toNonIndexed()])!;
        tooth.rotateZ(-lean).translate(r, y, 0).rotateY(t);
        teeth.push(tooth);
      }
    }
    const inserts = merge(teeth);
    add(`cone_${i}`, place(body), m.steel, out(1.35, -1.15));
    add(`inserts_${i}`, place(inserts), m.carbide, out(1.35, -1.15));

    // Jet nozzle between the legs
    const b = a + Math.PI / 3;
    add(`nozzle_${i}`, lathe([[0.07, 0], [0.16, 0], [0.16, 0.34], [0.12, 0.4], [0.06, 0.4], [0.07, 0]], 28).translate(Math.cos(b) * 0.56, -0.2, Math.sin(b) * 0.56), m.brass, [Math.cos(b) * 0.9, -0.35, Math.sin(b) * 0.9]);
  }
}

function christmasTree(m: Palette, add: Add) {
  add("connector", merge([cyl(0.85, 0.5, [0, -1.75, 0]), cyl(0.72, 0.4, [0, -1.35, 0]), cyl(0.95, 0.12, [0, -1.95, 0]), ...[0, 1, 2, 3, 4, 5].map((i) => cyl(0.1, 0.6, [Math.cos((i * Math.PI) / 3) * 0.82, -1.55, Math.sin((i * Math.PI) / 3) * 0.82], "y", 0.1, 16))]), m.dark, [0, -1, 0]);
  add("block", merge([box(0.95, 1.7, 0.95, [0, -0.3, 0]), cyl(0.62, 0.16, [0, 0.62, 0]), cyl(0.62, 0.16, [0, -1.2, 0])]), m.yellow, [0, 0, 0]);
  add("spool", merge([cyl(0.36, 0.5, [0, 0.93, 0]), cyl(0.56, 0.14, [0, 1.22, 0])]), m.steel, [0, 0.45, 0]);
  add("cap", merge([cyl(0.62, 0.36, [0, 1.5, 0]), cyl(0.4, 0.3, [0, 1.82, 0], "y", 0.28), new THREE.TorusGeometry(0.2, 0.045, 12, 32).translate(0, 2.08, 0)]), m.orange, [0, 1, 0]);
  add("wing", merge([box(0.72, 0.62, 0.7, [0.86, 0.05, 0]), cyl(0.36, 0.14, [1.28, 0.05, 0], "x")]), m.yellow, [0.75, 0, 0]);
  add("choke", merge([cyl(0.26, 0.5, [1.6, 0.05, 0], "x"), cyl(0.34, 0.9, [1.75, 0.35, 0]), cyl(0.24, 0.4, [1.75, 0.95, 0], "y", 0.2)]), m.steel, [1.35, 0.2, 0]);
  add("annulus", merge([box(0.6, 0.5, 0.6, [-0.78, -0.5, 0]), cyl(0.18, 0.5, [-1.2, -0.5, 0], "x"), cyl(0.3, 0.12, [-1.46, -0.5, 0], "x")]), m.yellow, [-0.9, 0, 0]);
  const actuator = (x: number, y: number, z: number, r: number) => merge([cyl(r, 0.62, [x, y, z + 0.32], "z"), cyl(r * 1.18, 0.1, [x, y, z + 0.06], "z"), cyl(r * 0.5, 0.22, [x, y, z + 0.72], "z"), box(0.07, 0.22, 0.07, [x, y, z + 0.86])]);
  add("actuator_0", actuator(0, 0.25, 0.48, 0.25), m.dark, [0, 0.1, 1]);
  add("actuator_1", actuator(0, -0.75, 0.48, 0.25), m.dark, [0, -0.1, 1]);
  add("actuator_2", actuator(0.86, 0.05, 0.36, 0.21), m.dark, [0.75, 0.1, 1.15]);
  add("flowline", new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.75, -0.05, 0], [1.8, -0.7, 0], [1.75, -1.3, 0.2], [1.3, -1.7, 0.5], [1.3, -1.95, 0.5]].map((p) => new THREE.Vector3(...(p as V3)))), 50, 0.14, 18), m.steel, [1.5, -0.6, 0.2]);
  const rails: THREE.BufferGeometry[] = [];
  for (const x of [-1.95, 2.25]) for (const z of [-1.15, 1.3]) rails.push(cyl(0.07, 4, [x, 0, z], "y", 0.07, 16));
  for (const y of [-1.9, 1.9]) {
    for (const z of [-1.15, 1.3]) rails.push(cyl(0.06, 4.2, [0.15, y, z], "x", 0.06, 16));
    for (const x of [-1.95, 2.25]) rails.push(cyl(0.06, 2.45, [x, y, 0.07], "z", 0.06, 16));
  }
  add("frame", merge(rails), m.orange, [0, 0, -1.6]);
  add("panel", merge([box(1, 0.8, 0.1, [-1.2, 0.75, 0.9]), ...[0, 1, 2, 3].map((i) => cyl(0.09, 0.14, [-1.5 + (i % 2) * 0.55, 0.56 + Math.floor(i / 2) * 0.38, 0.98], "z", 0.09, 20))]), m.dark, [-1.1, 0.5, 0.8]);
}

function espPump(m: Palette, add: Add) {
  const open = (200 * Math.PI) / 180;
  add("head", merge([cyl(0.42, 0.5, [0, 2.35, 0]), cyl(0.3, 0.4, [0, 2.75, 0], "y", 0.24), cyl(0.48, 0.1, [0, 2.1, 0])]), m.steel, [0, 1.35, 0]);
  add("housing", shell(0.44, 2, open, [0, 1, 0]), m.steel, [-1.35, 0.5, -0.4]);
  add("shaft", cyl(0.07, 4.2, [0, -0.1, 0], "y", 0.07, 24), m.polished, [0.95, 0.2, 0]);
  for (let i = 0; i < 5; i += 1) {
    const y = 0.25 + i * 0.38;
    const vanes: THREE.BufferGeometry[] = [lathe([[0.08, 0], [0.34, 0.02], [0.34, 0.05], [0.16, 0.12], [0.08, 0.14], [0.08, 0]], 36)];
    for (let k = 0; k < 7; k += 1) vanes.push(box(0.22, 0.1, 0.02, [0.22, 0.08, 0]).rotateY((k / 7) * Math.PI * 2));
    add(`impeller_${i}`, merge(vanes).translate(0, y, 0), m.brass, [0.35, (i - 2) * 0.26 + 0.45, 0.55]);
    add(`diffuser_${i}`, lathe([[0.1, 0], [0.38, 0], [0.38, 0.16], [0.34, 0.16], [0.3, 0.05], [0.1, 0.05], [0.1, 0]], 36).translate(0, y + 0.17, 0), m.dark, [-0.35, (i - 2) * 0.26 + 0.45, 0.1]);
  }
  const ports: THREE.BufferGeometry[] = [cyl(0.43, 0.14, [0, -0.02, 0]), cyl(0.43, 0.14, [0, -0.56, 0]), cyl(0.26, 0.5, [0, -0.29, 0])];
  for (let k = 0; k < 10; k += 1) ports.push(box(0.1, 0.46, 0.06, [0.38, -0.29, 0]).rotateY((k / 10) * Math.PI * 2));
  add("intake", merge(ports), m.yellow, [0, -0.35, 0]);
  add("protector", merge([cyl(0.4, 0.95, [0, -1.12, 0]), cyl(0.44, 0.08, [0, -0.66, 0]), cyl(0.44, 0.08, [0, -1.6, 0])]), m.steel, [0, -0.75, 0]);
  const fins: THREE.BufferGeometry[] = [cyl(0.4, 1.3, [0, -2.3, 0]), cyl(0.44, 0.1, [0, -1.68, 0]), cyl(0.36, 0.24, [0, -3.05, 0], "y", 0.4)];
  for (let i = 0; i < 12; i += 1) fins.push(cyl(0.42, 0.03, [0, -1.85 - i * 0.085, 0]));
  add("motor", merge(fins), m.dark, [0, -1.25, 0]);
  add("cable", new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.46, 2.6, 0.1], [0.5, 1, 0.1], [0.5, -0.6, 0.1], [0.46, -1.7, 0.1]].map((p) => new THREE.Vector3(...(p as V3)))), 60, 0.045, 10), m.rubber, [0.7, 0.2, -0.3]);
}

type Add = (name: string, geometry: THREE.BufferGeometry, material: THREE.Material, explode: V3) => void;

const builders: Record<ToolId, (m: Palette, add: Add) => void> = { tricone, tree: christmasTree, esp: espPump };

/** Named multi-part stand-in, used until a production .glb is supplied. */
export function buildAssembly(id: ToolId) {
  const group = new THREE.Group();
  const materials = palette();
  builders[id](materials, (name, geometry, material, explode) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.userData.explode = explode;
    group.add(mesh);
  });
  const dispose = () => {
    group.traverse((child) => {
      if (child instanceof THREE.Mesh) child.geometry.dispose();
    });
    Object.values(materials).forEach((material) => material.dispose());
  };
  return { group, dispose };
}
