import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Color, Object3D } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const BARS = 56;
const RADIUS = 2.75;
const dummy = new Object3D();

/** A spinning record inside a ring of level meters. */
export const Equalizer = ({ still }) => {
  const bars = useRef(null);
  const record = useRef(null);
  const size = useThree((state) => state.size);
  const geometry = useMemo(() => {
    const box = new RoundedBoxGeometry(0.2, 1, 0.2, 2, 0.05);
    box.translate(0, 0.5, 0);
    return box;
  }, []);

  useLayoutEffect(() => {
    const low = new Color('#32d74b');
    const high = new Color('#ffffff');
    for (let i = 0; i < BARS; i += 1) {
      const mix = (Math.cos((i / BARS) * Math.PI * 4) + 1) / 2;
      bars.current.setColorAt(i, low.clone().lerp(high, mix * 0.75));
    }
    bars.current.instanceColor.needsUpdate = true;
  }, []);

  useFrame(({ clock }) => {
    const time = still ? 2 : clock.elapsedTime;
    for (let i = 0; i < BARS; i += 1) {
      const angle = (i / BARS) * Math.PI * 2;
      const level = 0.5
        + 0.3 * Math.sin(angle * 3 + time * 1.9)
        + 0.2 * Math.sin(angle * 7 - time * 2.7);
      dummy.position.set(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
      dummy.rotation.y = -angle;
      dummy.scale.set(1, 0.25 + Math.max(0, level) * 1.9, 1);
      dummy.updateMatrix();
      bars.current.setMatrixAt(i, dummy.matrix);
    }
    bars.current.instanceMatrix.needsUpdate = true;
    record.current.rotation.y = -time * 0.9;
  });

  const fit = Math.min(1, size.width / size.height / 1.15);

  return (
    <>
      <directionalLight position={[-4, 8, 4]} intensity={2.8} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} />
      <group scale={fit} position-y={-0.4}>
        <instancedMesh ref={bars} args={[geometry, undefined, BARS]} castShadow frustumCulled={false}>
          <meshStandardMaterial roughness={0.35} />
        </instancedMesh>
        <group ref={record}>
          <mesh receiveShadow>
            <cylinderGeometry args={[2.25, 2.25, 0.12, 96]} />
            <meshPhysicalMaterial color="#17171a" roughness={0.3} clearcoat={0.8} />
          </mesh>
          {[1.2, 1.45, 1.7, 1.95].map((radius) => (
            <mesh key={radius} rotation-x={-Math.PI / 2} position-y={0.063}>
              <ringGeometry args={[radius, radius + 0.025, 96]} />
              <meshStandardMaterial color="#48484d" roughness={0.4} />
            </mesh>
          ))}
          <mesh position-y={0.03}>
            <cylinderGeometry args={[0.8, 0.8, 0.12, 64]} />
            <meshStandardMaterial color="#32d74b" roughness={0.4} />
          </mesh>
          <mesh position={[0.45, 0.095, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.02, 24]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
        </group>
      </group>
    </>
  );
};
