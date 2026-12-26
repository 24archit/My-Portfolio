import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Color, Object3D } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// H horn, D dark hide, C cream blaze, E eye, P ear, M muzzle, N nostril
const FACE = [
  'H...............H',
  'HH.............HH',
  'HH.............HH',
  '.HHH..DDCDD..HHH.',
  '...HHDDDCDDDHH...',
  '.PPPDDDCCCDDDPPP.',
  'PPPPDDDCCCDDDPPPP',
  '.PP.DEDCCCDED.PP.',
  '....DDDCCCDDD....',
  '....DDCCCCCDD....',
  '.....DCCCCCD.....',
  '.....CMMMMMC.....',
  '....MMMMMMMMM....',
  '....MNNMMMNNM....',
  '....MMMMMMMMM....',
  '.....MMMMMMM.....',
];
const TONES = { H: '#d1d1d6', D: '#3a3a44', C: '#ffffff', E: '#7b79ff', P: '#5a5a68', M: '#aeaeb2', N: '#242430' };
const DEPTH = { H: 0.5, D: 0.9, C: 1.25, E: 1.15, P: 0.45, M: 1.7, N: 1.35 };
const PITCH = 0.4;

const dummy = new Object3D();
const shade = new Color();
const GLOW = new Color('#5e5ce6');

/** A voxel portrait read by a scan line, which lifts each row as it passes. */
export const CattleScan = ({ still }) => {
  const mesh = useRef(null);
  const group = useRef(null);
  const line = useRef(null);
  const size = useThree((state) => state.size);
  const geometry = useMemo(() => new RoundedBoxGeometry(PITCH * 0.9, PITCH * 0.9, 1, 2, 0.05), []);
  const cells = useMemo(() => FACE.flatMap((row, r) => [...row].flatMap((code, c) => (
    code === '.' ? [] : [{
      x: (c - 8) * PITCH,
      y: (7.5 - r) * PITCH,
      depth: DEPTH[code],
      tone: new Color(TONES[code]),
    }]
  ))), []);

  const draw = (scanY) => {
    cells.forEach((cell, i) => {
      const lift = Math.exp(-((cell.y - scanY) ** 2) / 0.12);
      const depth = cell.depth + lift * 0.45;
      dummy.position.set(cell.x, cell.y, depth / 2);
      dummy.scale.set(1, 1, depth);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
      mesh.current.setColorAt(i, shade.copy(cell.tone).lerp(GLOW, lift * 0.75));
    });
    mesh.current.instanceMatrix.needsUpdate = true;
    mesh.current.instanceColor.needsUpdate = true;
  };

  useLayoutEffect(() => { draw(0.6); });

  useFrame(({ clock }) => {
    const time = still ? 0.2 : clock.elapsedTime;
    const scanY = Math.sin(time * 0.8) * 3.5;
    draw(scanY);
    line.current.position.y = scanY;
    group.current.rotation.y = -0.42 + Math.sin(time * 0.45) * 0.16;
  });

  const fit = Math.min(1, (size.width / size.height) * 0.95);

  return (
    <>
      <directionalLight position={[-5, 6, 8]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-normalBias={0.03} />
      <group ref={group} rotation={[0.12, -0.42, 0]} scale={fit} position-y={-0.15}>
        <instancedMesh ref={mesh} args={[geometry, undefined, cells.length]} castShadow receiveShadow frustumCulled={false}>
          <meshStandardMaterial roughness={0.5} />
        </instancedMesh>
        <mesh ref={line} position-z={0.9}>
          <boxGeometry args={[7.6, 0.035, 0.035]} />
          <meshBasicMaterial color="#8f8dff" />
        </mesh>
      </group>
    </>
  );
};
