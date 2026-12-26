import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useMediaQuery';

// three.js lives in its own chunk, fetched only when a stage is about to be seen.
const Scene = lazy(() => import('./Scene'));

let webgl;
const hasWebGL = () => {
  if (webgl === undefined) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      webgl = Boolean(gl);
      gl?.getExtension('WEBGL_lose_context')?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
};

// The 3D is decorative: if it fails to load or render, the page carries on without it.
class Quiet extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Mounts a 3D scene when it nears the viewport, pauses it off screen, and unmounts it once far
 * away: phones allow only a handful of live WebGL contexts at a time.
 */
export const Stage = ({ scene, style, ...props }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!hasWebGL()) return undefined;
    const watch = (update, rootMargin) => {
      const observer = new IntersectionObserver((entries) => update(entries.at(-1).isIntersecting), { rootMargin });
      observer.observe(ref.current);
      return observer;
    };
    const observers = [watch(setNear, '900px 0px'), watch(setVisible, '60px 0px')];
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  return (
    <div ref={ref} style={style} aria-hidden="true">
      {near && (
        <Quiet>
          <Suspense fallback={null}>
            <Scene name={scene} still={still} visible={visible} {...props} />
          </Suspense>
        </Quiet>
      )}
    </div>
  );
};
