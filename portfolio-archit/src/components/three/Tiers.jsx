import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const LEVELS = [
  { y: -1.7, color: '#5b2a86' },
  { y: 0, color: '#bf5af2' },
  { y: 1.7, color: '#e9d3fb' },
];
const LANES = [[-0.95, -0.95], [0.95, -0.3], [-0.3, 0.95], [0.95, 0.95], [-0.95, 0.35]];

/** Three service tiers with messages passing between them. */
export const Tiers = ({ still }) => {
  const packets = useRef([]);
  const group = useRef(null);
  const size = useThree((state) => state.size);
  const slab = useMemo(() => new RoundedBoxGeometry(3.6, 0.42, 3.6, 4, 0.16), []);
  const cube = useMemo(() => new RoundedBoxGeometry(0.34, 0.34, 0.34, 3, 0.07), []);

  useFrame(({ clock }) => {
    const time = still ? 1.3 : clock.elapsedTime;
    packets.current.forEach((mesh, i) => {
      // Pause at each tier, then glide to the next one.
      const travel = (Math.sin(time * 0.7 + i * 1.7) + 1) / 2;
      mesh.position.y = -1.7 + travel * 3.4 + 0.4;
      mesh.rotation.y = time * 0.5 + i;
    });
    group.current.rotation.y = Math.sin(time * 0.3) * 0.18;
  });

  const fit = Math.min(1, size.width / size.height / 0.95);

  return (
    <>
      <directionalLight position={[3, 9, 5]} intensity={2.6} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} />
      <group ref={group} scale={fit}>
        {LEVELS.map(({ y, color }) => (
          <mesh key={y} geometry={slab} position-y={y} castShadow receiveShadow>
            <meshPhysicalMaterial color={color} roughness={0.3} clearcoat={0.5} />
          </mesh>
        ))}
        {LANES.map(([x, z], i) => (
          <mesh
            key={`${x},${z}`}
            ref={(mesh) => { if (mesh) packets.current[i] = mesh; }}
            geometry={cube}
            position={[x, 0, z]}
            castShadow
          >
            <meshStandardMaterial color="#ffffff" roughness={0.35} />
          </mesh>
        ))}
      </group>
    </>
  );
};
