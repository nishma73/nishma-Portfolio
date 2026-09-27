import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { InteractiveRibbon } from './InteractiveRibbon';

export const AmbientBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  // Smooth cursor follow values
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Fluid spring smoothing with natural damping
  const smoothX = useSpring(mouseX, { damping: 28, stiffness: 180, mass: 0.6 });
  const smoothY = useSpring(mouseY, { damping: 28, stiffness: 180, mass: 0.6 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const handleMediaChange = (e: MediaQueryListEvent) => setCanHover(e.matches);
    mediaQuery.addEventListener('change', handleMediaChange);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    if (mediaQuery.matches && !shouldReduceMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [canHover, shouldReduceMotion, mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Structural Subtle Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25" />

      {/* Interactive 3D Flowing Ribbon (Mouse responsive & scroll parallax) */}
      <InteractiveRibbon />

      {/* Primary Fixed Ambient Gradient at Top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[850px] h-[300px] bg-gradient-to-b from-emerald-500/[0.045] to-transparent blur-3xl pointer-events-none" />

      {/* Floating Ambient Sphere 1 (Top Left / Hero - Emerald) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -25, 0],
                x: [0, 15, 0],
                scale: [1, 1.04, 1],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-16 -left-16 w-[380px] h-[380px] rounded-full bg-emerald-500/[0.03] blur-[110px] pointer-events-none"
      />

      {/* Floating Ambient Sphere 2 (Mid Right / Projects & Skills - Teal/Emerald) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, 30, 0],
                x: [0, -18, 0],
                scale: [1, 1.05, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute top-[35%] -right-20 w-[420px] h-[420px] rounded-full bg-teal-500/[0.025] blur-[120px] pointer-events-none"
      />

      {/* Floating Ambient Sphere 3 (Lower Left / Contact - Deep Emerald) */}
      <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : {
                y: [0, -22, 0],
                x: [0, 18, 0],
                scale: [1, 1.03, 1],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 4,
        }}
        className="absolute bottom-10 left-[8%] w-[400px] h-[400px] rounded-full bg-emerald-600/[0.025] blur-[115px] pointer-events-none"
      />

      {/* Interactive Cursor-Following Glow (Desktop Only, Fluid Spring Physics) */}
      {canHover && !shouldReduceMotion && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="pointer-events-none fixed top-0 left-0 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.04)_0%,rgba(16,185,129,0.01)_40%,transparent_70%)] blur-2xl z-0"
        />
      )}
    </div>
  );
};
