import * as THREE from "three";

export type ExplodeItem = { mesh: THREE.Mesh; initialPosition: THREE.Vector3; explosionVector: THREE.Vector3 };

/**
 * Prepares any assembly, procedural or .glb. Every mesh keeps its starting
 * position in userData and gets a vector away from the assembly's centre.
 * A mesh may carry its own offset (Blender custom property "explode": [x, y, z]).
 */
export function prepareExplode(root: THREE.Object3D, reach = 0.9): ExplodeItem[] {
  root.updateMatrixWorld(true);
  const centre = new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3());
  const items: ExplodeItem[] = [];
  root.traverse((child) => {
    if (!(child instanceof THREE.Mesh) || !child.parent) return;
    const data = child.userData as { initialPosition?: THREE.Vector3; explode?: number[] };
    data.initialPosition ??= child.position.clone();
    let vector: THREE.Vector3;
    if (Array.isArray(data.explode) && data.explode.length === 3) {
      vector = new THREE.Vector3(...(data.explode as [number, number, number]));
    } else {
      const from = new THREE.Box3().setFromObject(child).getCenter(new THREE.Vector3());
      const to = from.clone().add(from.clone().sub(centre).multiplyScalar(reach));
      // World offset, expressed in the parent's space.
      vector = child.parent.worldToLocal(to).sub(child.parent.worldToLocal(from));
    }
    items.push({ mesh: child, initialPosition: data.initialPosition, explosionVector: vector });
  });
  return items;
}
