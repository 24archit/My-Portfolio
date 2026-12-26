import React, { useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { NeutralToneMapping, PMREMGenerator } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { SilkRibbon } from './SilkRibbon';
import { CattleScan } from './CattleScan';
import { Tiers } from './Tiers';
import { Equalizer } from './Equalizer';
import { GitGraph } from './GitGraph';
import { Processor } from './Processor';

const SCENES = {
  ribbon:    { Model: SilkRibbon, camera: { position: [0, 0, 10], fov: 30 } },
  cattle:    { Model: CattleScan, camera: { position: [0, 0, 15], fov: 30 } },
  tiers:     { Model: Tiers,     camera: { position: [7, 6.2, 9], fov: 28 } },
  git:       { Model: GitGraph, camera: { position: [0, 2.2, 13], fov: 26 } },
  processor: { Model: Processor, camera: { position: [8, 6.6, 8], fov: 30 } },
  equalizer: { Model: Equalizer, camera: { position: [0, 6.5, 9.5], fov: 30 } },
};

// Soft studio reflections, generated locally so no HDR file has to be downloaded.
const Studio = ({ intensity }) => {
  const get = useThree((state) => state.get);

  useEffect(() => {
    const { gl, scene, invalidate } = get();
    const pmrem = new PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = intensity;
    invalidate();
    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [get, intensity]);

  return null;
};

const Aim = () => {
  const camera = useThree((state) => state.camera);
  useEffect(() => { camera.lookAt(0, 0, 0); }, [camera]);
  return null;
};

export default function Scene({ name, still, visible, ...props }) {
  const { Model, camera } = SCENES[name];
  let frameloop = 'demand';
  if (!still) frameloop = visible ? 'always' : 'never';

  return (
    <Canvas
      camera={camera}
      dpr={[1, 1.75]}
      frameloop={frameloop}
      shadows="percentage"
      gl={{ alpha: true, antialias: true, toneMapping: NeutralToneMapping, powerPreference: 'high-performance' }}
      style={{ pointerEvents: 'none' }}
    >
      <Aim />
      <Studio intensity={0.45} />
      <Model still={still} {...props} />
    </Canvas>
  );
}
