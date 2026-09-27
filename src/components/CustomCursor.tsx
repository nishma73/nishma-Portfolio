import React, { useEffect, useRef } from 'react';
import { useCursor } from '../context/cursorContextDef';

export const CustomCursor: React.FC = () => {
  const { navTarget, setNavTarget } = useCursor();
  const cursorRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -100, y: -100 });
  const currentRef = useRef({ x: -100, y: -100, width: 12, height: 12 });
  const navTargetRef = useRef(navTarget);

  useEffect(() => {
    navTargetRef.current = navTarget;
  }, [navTarget]);

  const isVisibleRef = useRef(false);
  const hasInitializedRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      // Ignore simulated mouse events on mobile / touch screen widths (< 768px)
      if (window.innerWidth < 768) return;

      mouseRef.current = { x: e.clientX, y: e.clientY };

      // Initialize position on first mouse move to prevent flying across screen
      if (!hasInitializedRef.current) {
        hasInitializedRef.current = true;
        currentRef.current.x = e.clientX - 6;
        currentRef.current.y = e.clientY - 6;
      }

      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        if (cursorRef.current) {
          cursorRef.current.style.opacity = '1';
        }
        document.body.classList.add('has-custom-cursor');
      }

      // Check if mouse is over any navigation item or inside nav container
      const navItem = (e.target as HTMLElement | null)?.closest?.('[data-nav-item]') as HTMLElement | null;
      const inNavContainer = Boolean((e.target as HTMLElement | null)?.closest?.('[data-nav-container]'));

      if (navItem) {
        const rect = navItem.getBoundingClientRect();
        const label = navItem.getAttribute('data-nav-item') || '';
        if (!navTargetRef.current || navTargetRef.current.label !== label) {
          setNavTarget({
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            label,
          });
        }
      } else if (!inNavContainer && navTargetRef.current) {
        setNavTarget(null);
      }
    };

    const onMouseLeave = () => {
      isVisibleRef.current = false;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
      setNavTarget(null);
    };

    const onMouseEnter = () => {
      if (window.innerWidth < 768) return;
      isVisibleRef.current = true;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    const onResizeOrScroll = () => {
      if (window.innerWidth < 768) {
        document.body.classList.remove('has-custom-cursor');
        if (cursorRef.current) {
          cursorRef.current.style.opacity = '0';
        }
        setNavTarget(null);
        return;
      }

      if (navTargetRef.current) {
        const activeEl = document.querySelector(`[data-nav-item="${navTargetRef.current.label}"]`);
        if (activeEl) {
          const rect = activeEl.getBoundingClientRect();
          setNavTarget({
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            label: navTargetRef.current.label,
          });
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    window.addEventListener('scroll', onResizeOrScroll, { passive: true });
    window.addEventListener('resize', onResizeOrScroll, { passive: true });

    // Smooth 60/120fps lerp loop
    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;
    let wasNav = false;

    const render = () => {
      const isNav = Boolean(navTargetRef.current);
      const factor = isNav ? 0.28 : 0.20;

      const targetX = isNav ? navTargetRef.current!.left : mouseRef.current.x - 6;
      const targetY = isNav ? navTargetRef.current!.top : mouseRef.current.y - 6;
      const targetW = isNav ? navTargetRef.current!.width : 12;
      const targetH = isNav ? navTargetRef.current!.height : 12;

      currentRef.current.x = lerp(currentRef.current.x, targetX, factor);
      currentRef.current.y = lerp(currentRef.current.y, targetY, factor);
      currentRef.current.width = lerp(currentRef.current.width, targetW, factor);
      currentRef.current.height = lerp(currentRef.current.height, targetH, factor);

      if (cursorRef.current && isVisibleRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0)`;
        cursorRef.current.style.width = `${currentRef.current.width}px`;
        cursorRef.current.style.height = `${currentRef.current.height}px`;

        if (isNav !== wasNav) {
          wasNav = isNav;
          if (isNav) {
            cursorRef.current.style.backgroundColor = 'rgba(16, 185, 129, 0.16)';
            cursorRef.current.style.borderColor = 'rgba(52, 211, 153, 0.65)';
            cursorRef.current.style.boxShadow =
              '0 0 16px 2px rgba(16, 185, 129, 0.28), inset 0 0 10px rgba(52, 211, 153, 0.15)';
          } else {
            cursorRef.current.style.backgroundColor = 'rgba(52, 211, 153, 0.95)';
            cursorRef.current.style.borderColor = 'rgba(16, 185, 129, 0.8)';
            cursorRef.current.style.boxShadow =
              '0 0 10px 2px rgba(52, 211, 153, 0.8), 0 0 20px 4px rgba(16, 185, 129, 0.35)';
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      window.removeEventListener('scroll', onResizeOrScroll);
      window.removeEventListener('resize', onResizeOrScroll);
      cancelAnimationFrame(animId);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [setNavTarget]);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[60] select-none rounded-full"
      style={{
        width: 12,
        height: 12,
        transform: 'translate3d(-100px, -100px, 0)',
        opacity: 0,
        backgroundColor: 'rgba(52, 211, 153, 0.95)',
        borderColor: 'rgba(16, 185, 129, 0.8)',
        borderWidth: 1,
        borderStyle: 'solid',
        boxShadow: '0 0 10px 2px rgba(52, 211, 153, 0.8), 0 0 20px 4px rgba(16, 185, 129, 0.35)',
        transition:
          'opacity 0.2s ease, background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease',
        willChange: 'transform, width, height',
      }}
    />
  );
};
