import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { CatmullRomCurve3, Color, TubeGeometry, Vector3 } from 'three';

const HALF = 6;
const MERGED = new Color('#32d74b');
const REVIEW = new Color('#ffb340');

const buildBranch = (pr, i, count) => {
  const merged = pr.status === 'merged';
  const start = -HALF + 0.7 + (i / count) * (HALF * 2 - 2.9);
  // Alternate above and below the trunk, each leaning a little toward or away from the viewer.
  const angle = (i % 2 ? -1 : 1) * (Math.PI / 2 - ((i % 3) - 1) * 0.55);
  const reach = 1.45 + (i % 3) * 0.32;
  const at = (dx, r) => new Vector3(start + dx, Math.sin(angle) * r, Math.cos(angle) * r);
  const points = merged
    ? [at(0, 0), at(0.35, reach * 0.55), at(0.85, reach), at(1.55, reach), at(2.05, reach * 0.55), at(2.4, 0)]
    : [at(0, 0), at(0.35, reach * 0.55), at(0.85, reach), at(1.5, reach * 1.12), at(2.1, reach * 1.18)];
  const curve = new CatmullRomCurve3(points, false, 'centripetal');
  return {
    number: pr.number,
    merged,
    curve,
    tone: merged ? MERGED : REVIEW,
    tube: new TubeGeometry(curve, 72, 0.07, 14),
    commits: (merged ? [0, 0.38, 0.62, 1] : [0, 0.5, 1]).map((t) => curve.getPointAt(t)),
  };
};

const Branch = ({ branch, index, active, still }) => {
  const group = useRef(null);
  const pulse = useRef(null);
  const level = useRef(1);

  useFrame(({ clock }, delta) => {
    const target = active === null || active === branch.number ? 1 : 0.18;
    level.current += (target - level.current) * (still ? 1 : 1 - Math.exp(-delta * 7));
    group.current.traverse((node) => {
      if (!node.isMesh || node === pulse.current) return;
      node.material.color.copy(branch.tone).multiplyScalar(level.current);
      node.material.emissive.copy(branch.tone).multiplyScalar(level.current * 0.35);
    });
    const t = still ? 0.5 : (clock.elapsedTime * 0.22 + index * 0.37) % 1;
    branch.curve.getPointAt(t, pulse.current.position);
    pulse.current.scale.setScalar(level.current * (branch.merged ? Math.sin(t * Math.PI) : 1 - t * 0.6));
  });

  return (
    <group ref={group}>
      <mesh geometry={branch.tube}>
        <meshStandardMaterial roughness={0.35} />
      </mesh>
      {branch.commits.map((point, i) => (
        <mesh key={i} position={point}>
          <sphereGeometry args={[!branch.merged && i === 2 ? 0.3 : 0.17, 28, 20]} />
          <meshStandardMaterial roughness={0.3} />
        </mesh>
      ))}
      <mesh ref={pulse}>
        <sphereGeometry args={[0.12, 16, 12]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
    </group>
  );
};

/** Pull requests as branches: merged ones curve back into the trunk, open ones are still growing. */
export const GitGraph = ({ prs, active = null, still }) => {
  const root = useRef(null);
  const size = useThree((state) => state.size);
  const branches = useMemo(() => prs.map((pr, i) => buildBranch(pr, i, prs.length)), [prs]);

  useEffect(() => () => branches.forEach(({ tube }) => tube.dispose()), [branches]);

  useFrame(({ clock }) => {
    const time = still ? 0 : clock.elapsedTime;
    root.current.rotation.x = Math.sin(time * 0.35) * 0.4;
  });

  const fit = Math.min(1, size.width / size.height / 2.2);

  return (
    <>
      <directionalLight position={[-3, 7, 8]} intensity={2.2} />
      <group rotation-y={-0.14} scale={fit}>
        <group ref={root}>
          <mesh rotation-z={Math.PI / 2}>
            <cylinderGeometry args={[0.11, 0.11, HALF * 2, 24]} />
            <meshStandardMaterial color="#009cd7" emissive="#009cd7" emissiveIntensity={0.3} roughness={0.35} />
          </mesh>
          {branches.map((branch, i) => (
            <Branch key={branch.number} branch={branch} index={i} active={active} still={still} />
          ))}
        </group>
      </group>
    </>
  );
};
