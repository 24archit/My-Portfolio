import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Color, Object3D } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const SIDE = 3.7;
const GAP = 0.95;
const OPEN = 2.15; // Clearance above the chosen layer; the rest close up to make room.
const PINS = 13;
const dummy = new Object3D();

// Height of a layer, counted down from the top. Total height is the same whichever is open.
const heightOf = (index, count, active) => {
  const span = GAP * (count - 1);
  if (active === null || active === 0) return span / 2 - index * GAP;
  const tight = (span - OPEN) / (count - 2);
  return span / 2 - (index < active ? index * tight : (index - 1) * tight + OPEN);
};

const Pins = () => {
  const mesh = useRef(null);
  useLayoutEffect(() => {
    for (let i = 0; i < PINS * PINS; i += 1) {
      const step = (SIDE - 0.5) / (PINS - 1);
      dummy.position.set((i % PINS) * step - (SIDE - 0.5) / 2, -0.19, Math.floor(i / PINS) * step - (SIDE - 0.5) / 2);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, []);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PINS * PINS]} frustumCulled={false}>
      <cylinderGeometry args={[0.045, 0.035, 0.22, 10]} />
      <meshStandardMaterial color="#d9b36a" metalness={0.9} roughness={0.3} />
    </instancedMesh>
  );
};

const Layer = ({ index, count, group, active, still, plate, outline }) => {
  const root = useRef(null);
  const slab = useRef(null);
  const rim = useRef(null);
  const cores = useRef([]);
  const y = useRef(null);
  const level = useRef(1);
  const tone = useMemo(() => new Color(group.color), [group.color]);

  // One core per skill, on the squarest grid that holds them.
  const layout = useMemo(() => {
    const total = group.skills.length;
    const columns = Math.ceil(Math.sqrt(total));
    const rows = Math.ceil(total / columns);
    const cell = (SIDE - 0.6) / columns;
    const depth = (SIDE - 0.6) / rows;
    return {
      geometry: new RoundedBoxGeometry(cell * 0.8, 0.16, depth * 0.8, 3, 0.05),
      spots: group.skills.map((skill, i) => {
        const row = Math.floor(i / columns);
        const inRow = row === rows - 1 ? total - row * columns : columns;
        return { skill, x: ((i % columns) - (inRow - 1) / 2) * cell, z: (row - (rows - 1) / 2) * depth };
      }),
    };
  }, [group.skills]);

  useFrame(({ clock }, delta) => {
    const ease = still ? 1 : 1 - Math.exp(-delta * 5);
    const chosen = active === index;
    level.current += ((active === null ? 0.75 : Number(chosen)) - level.current) * ease;

    // Start closed, as one solid chip, then ease apart.
    y.current ??= ((count - 1) / 2 - index) * 0.34;
    y.current += (heightOf(index, count, active) - y.current) * (still ? 1 : 1 - Math.exp(-delta * 3.2));
    root.current.position.y = y.current;

    slab.current.material.color.set('#1c1c22').lerp(tone, level.current * 0.1);
    rim.current.material.color.copy(tone).multiplyScalar(0.25 + level.current * 0.75);
    cores.current.forEach((core, i) => {
      const beat = still ? 0 : Math.max(0, Math.sin(clock.elapsedTime * 1.3 - i * 0.7 - index)) ** 4 * 0.25;
      core.material.color.copy(tone).multiplyScalar(0.16 + level.current * 0.7);
      core.material.emissive.copy(tone).multiplyScalar(level.current * (0.28 + beat));
    });
  });

  return (
    <group ref={root}>
      <mesh ref={slab} geometry={plate} castShadow receiveShadow>
        <meshPhysicalMaterial color="#1c1c22" metalness={0.55} roughness={0.35} clearcoat={0.5} />
      </mesh>
      <mesh ref={rim} geometry={outline}>
        <meshBasicMaterial toneMapped={false} />
      </mesh>
      {layout.spots.map(({ skill, x, z }, i) => (
        <mesh
          key={skill}
          ref={(mesh) => { if (mesh) cores.current[i] = mesh; }}
          geometry={layout.geometry}
          position={[x, 0.15, z]}
          castShadow
        >
          <meshStandardMaterial roughness={0.35} />
        </mesh>
      ))}
      {index === count - 1 && <Pins />}
    </group>
  );
};

/** An exploded processor: a layer per discipline, a core per skill. */
export const Processor = ({ groups, active = null, still }) => {
  const root = useRef(null);
  const size = useThree((state) => state.size);
  const plate = useMemo(() => new RoundedBoxGeometry(SIDE, 0.16, SIDE, 4, 0.06), []);
  const outline = useMemo(() => new RoundedBoxGeometry(SIDE + 0.035, 0.035, SIDE + 0.035, 3, 0.015), []);

  useFrame(({ clock }) => {
    root.current.rotation.y = still ? 0 : Math.sin(clock.elapsedTime * 0.3) * 0.12;
  });

  const fit = Math.min(1, size.width / size.height / 0.86) * 0.9;

  return (
    <>
      <directionalLight position={[2, 9, 5]} intensity={2.6} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} />
      <group ref={root} scale={fit}>
        {groups.map((group, i) => (
          <Layer
            key={group.category}
            index={i}
            count={groups.length}
            group={group}
            active={active}
            still={still}
            plate={plate}
            outline={outline}
          />
        ))}
      </group>
    </>
  );
};
