import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { DoubleSide } from 'three';

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vView;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    float s = position.x;
    float twist = s * 0.34 + uPhase + sin(uTime * 0.22 + s * 0.25) * 0.55;
    float width = position.y * (1.0 + 0.25 * sin(s * 0.6 + uPhase));
    vec3 p = vec3(
      s + sin(s * 0.5 + uPhase) * 0.5,
      cos(twist) * width + sin(s * 0.42 + uPhase + uTime * 0.18) * 0.75,
      sin(twist) * width + cos(s * 0.5 + uTime * 0.15) * 0.5
    );
    // A gentle cross-fold keeps the surface curved, so light always has an edge to catch.
    p.z += sin(position.y * 1.6 + s * 0.7 + uTime * 0.25) * 0.28;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    vView = view.xyz;
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vView;
  varying vec2 vUv;

  void main() {
    vec3 normal = normalize(cross(dFdx(vView), dFdy(vView)));
    float facing = abs(dot(normal, normalize(-vView)));
    float rim = pow(1.0 - facing, 2.2);
    float edge = min(vUv.y, 1.0 - vUv.y);
    float hem = 1.0 - smoothstep(0.0, 0.035, edge);
    float sheen = pow(max(dot(normal, normalize(vec3(0.4, 0.7, 0.6))), 0.0), 5.0);

    vec3 color = vec3(0.004, 0.012, 0.07);
    color += vec3(0.0, 0.10, 0.72) * rim;
    color += vec3(0.02, 0.22, 1.0) * pow(rim, 3.0);
    color += vec3(0.0, 0.10, 0.45) * sheen;
    color += vec3(0.04, 0.42, 1.0) * hem * 0.75;

    float ends = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x);
    gl_FragColor = vec4(color, ends);
    #include <colorspace_fragment>
  }
`;

const RIBBONS = [
  { phase: 0.4, width: 2.1, position: [0, 0.1, 0] },
  { phase: 2.6, width: 1.2, position: [0.6, -0.3, -1.6] },
];

const Ribbon = ({ phase, width, position, still }) => {
  const material = useRef(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPhase: { value: phase } }), [phase]);

  useFrame(({ clock }) => {
    material.current.uniforms.uTime.value = still ? 4 : clock.elapsedTime;
  });

  return (
    <mesh position={position} frustumCulled={false}>
      <planeGeometry args={[19, width, 320, 40]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        side={DoubleSide}
        transparent
      />
    </mesh>
  );
};

/** The banner's blue ribbon as a living surface that leans toward the cursor. */
export const SilkRibbon = ({ still }) => {
  const group = useRef(null);
  const pointer = useRef({ x: 0, y: 0 });
  const size = useThree((state) => state.size);

  useEffect(() => {
    if (still) return undefined;
    const onMove = (event) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [still]);

  useFrame((_, delta) => {
    if (still) return;
    const ease = 1 - Math.exp(-delta * 3);
    const { rotation } = group.current;
    rotation.x += (pointer.current.y * 0.22 - rotation.x) * ease;
    rotation.y += (pointer.current.x * 0.12 - rotation.y) * ease;
  });

  // Wide, short frames only see a thin slice of the world, so pull the ribbon back to fit.
  const fit = Math.min(1.25, Math.max(0.8, (size.width / size.height) * 0.3));

  return (
    <group ref={group} scale={fit}>
      {RIBBONS.map((ribbon) => <Ribbon key={ribbon.phase} {...ribbon} still={still} />)}
    </group>
  );
};
