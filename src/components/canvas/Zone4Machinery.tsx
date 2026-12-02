"use client";

import { createPortal, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Html, Lightformer, useGLTF } from "@react-three/drei";
import { Component, Suspense, useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { STAGE } from "@/src/components/canvas/CameraController";
import { getTool, type Tool } from "@/src/data/tools";
import { buildAssembly } from "@/src/lib/assemblies";
import { prepareExplode } from "@/src/lib/explode";
import { frameState, useExperienceStore } from "@/src/store/useExperienceStore";

const DRACO = "/draco/";
const scaleOf = { tricone: 1.22, tree: 0.98, esp: 0.8 } as const;

class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Pins({ root, tool }: { root: THREE.Object3D; tool: Tool }) {
  const selected = useExperienceStore((state) => state.selectedPart);
  const selectPart = useExperienceStore((state) => state.selectPart);
  const pins = useMemo(
    () =>
      tool.parts.flatMap((part) => {
        const mesh = root.getObjectByName(part.mesh);
        if (!(mesh instanceof THREE.Mesh)) return [];
        mesh.geometry.computeBoundingBox();
        const at = mesh.geometry.boundingBox!.getCenter(new THREE.Vector3());
        return [{ part, mesh, at }];
      }),
    [root, tool],
  );

  return pins.map(({ part, mesh, at }) =>
    createPortal(
      <Html key={part.mesh} position={at} center distanceFactor={10} zIndexRange={[20, 10]}>
        <button
          type="button"
          aria-label={part.title}
          aria-pressed={selected === part.mesh}
          onClick={() => selectPart(selected === part.mesh ? null : part.mesh)}
          className="group grid h-7 w-7 place-items-center"
        >
          <span
            className={`block rounded-full border-2 border-bone transition-all duration-300 ${
              selected === part.mesh ? "h-4 w-4 bg-orange" : "h-2.5 w-2.5 bg-ink group-hover:h-4 group-hover:w-4 group-hover:bg-orange"
            }`}
          />
        </button>
      </Html>,
      mesh,
      undefined,
    ),
  );
}

/** Moves every mesh between its starting position and its exploded one. */
function Exploded({ root, tool }: { root: THREE.Object3D; tool: Tool }) {
  const spin = useRef<THREE.Group>(null);
  const amount = useRef(0);
  const items = useMemo(() => prepareExplode(root), [root]);
  const zone = useExperienceStore((state) => state.activeZone);
  const size = useThree((state) => state.size);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const { explodeAmount } = useExperienceStore.getState();
    amount.current = THREE.MathUtils.damp(amount.current, explodeAmount, 5, dt);
    for (const { mesh, initialPosition, explosionVector } of items) {
      mesh.position.copy(initialPosition).addScaledVector(explosionVector, amount.current);
    }
    if (!frameState.dragging) {
      frameState.spin += frameState.spinVelocity * dt + dt * 0.08;
      frameState.spinVelocity *= Math.exp(-3 * dt);
    }
    if (spin.current) {
      spin.current.rotation.y = frameState.spin;
      const fit = Math.min(1, (size.width / size.height) * 1.15);
      spin.current.scale.setScalar(scaleOf[tool.id] * THREE.MathUtils.lerp(1, 0.74, amount.current) * fit);
    }
  });

  return (
    <group ref={spin}>
      <group rotation={tool.id === "esp" ? [0, 0, -0.5] : [0, 0, 0]}>
        <primitive object={root} />
        {zone === 4 && <Pins root={root} tool={tool} />}
      </group>
    </group>
  );
}

function Procedural({ tool }: { tool: Tool }) {
  const assembly = useMemo(() => buildAssembly(tool.id), [tool.id]);
  useEffect(() => assembly.dispose, [assembly]);
  return <Exploded root={assembly.group} tool={tool} />;
}

function Model({ tool, url }: { tool: Tool; url: string }) {
  const { scene } = useGLTF(url, DRACO);
  const root = useMemo(() => scene.clone(true), [scene]);
  return <Exploded root={root} tool={tool} />;
}

/** Local studio lights, if the preset HDRI cannot be fetched. */
function LocalStudio() {
  return (
    <Environment resolution={128}>
      <Lightformer intensity={3} position={[0, 5, 2]} scale={[8, 2, 1]} />
      <Lightformer intensity={5} position={[-5, 1, -2]} scale={[2, 6, 1]} color="#bfe4f2" />
      <Lightformer intensity={2} position={[5, 1, 3]} scale={[2, 5, 1]} color="#ffe2c2" />
    </Environment>
  );
}

export function Zone4Machinery({ shadowResolution }: { shadowResolution: number }) {
  const group = useRef<THREE.Group>(null);
  const zone = useExperienceStore((state) => state.activeZone);
  const tool = getTool(useExperienceStore((state) => state.activeTool));

  // A pool of light on the floor that fades into the background.
  const floor = useMemo(() => {
    const geometry = new THREE.RingGeometry(0, 24, 64, 24);
    const at = geometry.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(at.count * 3);
    const lit = new THREE.Color("#2a353a");
    const edge = new THREE.Color("#05080a");
    const c = new THREE.Color();
    for (let i = 0; i < at.count; i += 1) {
      c.copy(edge).lerp(lit, Math.exp(-((Math.hypot(at.getX(i), at.getY(i)) / 6) ** 2)));
      colors.set([c.r, c.g, c.b], i * 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);
  useEffect(() => () => floor.dispose(), [floor]);

  useFrame(() => {
    if (group.current) group.current.visible = frameState.p > 0.772;
  });

  return (
    <>
      {zone === 4 && (
        <Boundary fallback={<LocalStudio />}>
          <Suspense fallback={null}>
            <Environment preset="city" />
          </Suspense>
        </Boundary>
      )}
      <group ref={group} position={STAGE} visible={false}>
        {tool.model ? (
          <Boundary fallback={<Procedural tool={tool} />}>
            <Suspense fallback={<Procedural tool={tool} />}>
              <Model tool={tool} url={tool.model} />
            </Suspense>
          </Boundary>
        ) : (
          <Procedural key={tool.id} tool={tool} />
        )}
        {zone === 4 && (
          <ContactShadows position={[0, -2.9, 0]} opacity={0.75} scale={13} blur={2.4} far={5} resolution={shadowResolution} color="#000000" />
        )}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.93, 0]} geometry={floor}>
          <meshBasicMaterial vertexColors fog={false} />
        </mesh>
      </group>
    </>
  );
}
