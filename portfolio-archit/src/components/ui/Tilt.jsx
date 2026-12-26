import React from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const SPRING = { stiffness: 180, damping: 22, mass: 0.6 };

/** Leans a card toward the cursor in 3D, with a soft light that follows it. */
export const Tilt = ({ children, max = 6, radius = 22 }) => {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const light = useSpring(0, SPRING);
  const rotateX = useSpring(useTransform(y, [0, 1], [max, -max]), SPRING);
  const rotateY = useSpring(useTransform(x, [0, 1], [-max, max]), SPRING);
  const left = useTransform(x, (v) => v * 100);
  const top = useTransform(y, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(circle at ${left}% ${top}%, rgba(255,255,255,0.09), transparent 45%)`;

  const onPointerMove = (event) => {
    if (reduce || event.pointerType !== 'mouse') return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left) / box.width);
    y.set((event.clientY - box.top) / box.height);
    light.set(1);
  };
  const onPointerLeave = () => {
    x.set(0.5);
    y.set(0.5);
    light.set(0);
  };

  return (
    <div style={{ height: '100%', perspective: 1100 }} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div style={{ height: '100%', position: 'relative', rotateX, rotateY }}>
        {children}
        <motion.div
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, borderRadius: radius, background: glare, opacity: light, pointerEvents: 'none' }}
        />
      </motion.div>
    </div>
  );
};
