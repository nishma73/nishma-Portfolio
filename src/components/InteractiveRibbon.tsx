import React, { useEffect, useRef } from 'react';

export const InteractiveRibbon: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let scrollY = 0;

    // Mouse coordinates with smooth interpolation
    let mouse = {
      x: -2000,
      y: -2000,
      targetX: -2000,
      targetY: -2000,
    };

    // Resize handler with devicePixelRatio support
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Track scroll for subtle parallax
    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Track mouse with smoothing
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };

    if (isPointerFine && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Strand count and curve resolution
    const STRANDS = 6;
    const POINTS = 55;
    let time = 0;

    // Render loop
    const render = () => {
      time += 0.012;

      // Smooth mouse interpolation (spring-like lag)
      mouse.x += (mouse.targetX - mouse.x) * 0.045;
      mouse.y += (mouse.targetY - mouse.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      // Only draw when visible in the upper scroll viewport
      const parallaxY = -scrollY * 0.22;
      const baseY = height * 0.38 + parallaxY;

      // If scrolled far past hero/about, we can skip expensive render
      if (baseY + 300 < 0) {
        if (!prefersReducedMotion) {
          animationFrameId = requestAnimationFrame(render);
        }
        return;
      }

      // Draw multi-layered flowing ribbon strands
      for (let s = 0; s < STRANDS; s++) {
        const strandRatio = s / (STRANDS - 1); // 0 to 1
        const strandOffset = (strandRatio - 0.5) * 44; // Vertical 3D depth layer separation
        const depthScale = 0.85 + strandRatio * 0.3;

        ctx.beginPath();

        let prevX = 0;
        let prevY = 0;

        for (let i = 0; i <= POINTS; i++) {
          const t = i / POINTS;
          const x = t * width;

          // Organic 3D wave harmonics
          const wave1 = Math.sin(t * 3.8 + time + s * 0.25) * 52 * depthScale;
          const wave2 = Math.cos(t * 6.2 - time * 0.7 + s * 0.15) * 28;
          const wave3 = Math.sin(t * 2.1 + time * 0.5) * 35;

          let y = baseY + strandOffset + wave1 + wave2 + wave3;

          // Interactive mouse deformation (smooth radial flex towards/around cursor)
          if (isPointerFine && !prefersReducedMotion && mouse.x > -500) {
            const dx = x - mouse.x;
            const dy = y - mouse.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 320;

            if (dist < maxDist) {
              const influence = Math.pow(1 - dist / maxDist, 2.2);
              // Fluid wave ripple deformation
              const pull = Math.sin(dist * 0.04 - time * 2) * 24 * influence;
              y += pull + (mouse.y - y) * 0.15 * influence;
            }
          }

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            // Smooth bezier interpolation between points
            const xc = (prevX + x) / 2;
            const yc = (prevY + y) / 2;
            ctx.quadraticCurveTo(prevX, prevY, xc, yc);
          }

          prevX = x;
          prevY = y;
        }

        // Distinct gradient stroke for each strand (emerald into cyan and obsidian)
        const alpha = (0.08 + strandRatio * 0.18) * (isPointerFine ? 1 : 0.65);
        const grad = ctx.createLinearGradient(0, baseY - 60, width, baseY + 60);
        grad.addColorStop(0, `rgba(16, 185, 129, ${alpha * 0.2})`);
        grad.addColorStop(0.35, `rgba(16, 185, 129, ${alpha * 1.2})`);
        grad.addColorStop(0.7, `rgba(20, 184, 166, ${alpha * 0.9})`);
        grad.addColorStop(1, `rgba(6, 182, 212, ${alpha * 0.2})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2 + strandRatio * 1.4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Subtle soft glow on center strand
        if (s === 2 || s === 3) {
          ctx.shadowColor = 'rgba(16, 185, 129, 0.25)';
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // If reduced motion is requested, render once statically
    if (prefersReducedMotion) {
      render();
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      style={{ opacity: 0.9 }}
      aria-hidden="true"
    />
  );
};
