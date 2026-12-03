import { useEffect, useRef, useState } from 'react';

const TRAIL_COUNT = 6;

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let visible = false;
    let hovering = false;
    let pressed = false;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let scale = 1;

    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));

    const updateInteractiveState = (target) => {
      hovering = Boolean(
        target?.closest?.('a, button, input, textarea, select, [role="button"], label')
      );
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
        for (const p of trail) {
          p.x = mouseX;
          p.y = mouseY;
        }
      }
      updateInteractiveState(e.target);
    };

    const onMouseDown = () => {
      pressed = true;
    };

    const onMouseUp = () => {
      pressed = false;
    };

    const onMouseLeave = () => {
      visible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    let animId;
    const render = () => {
      // Smooth spring lerp for outer ring
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      const targetScale = pressed ? 0.78 : hovering ? 1.45 : 1;
      scale += (targetScale - scale) * 0.2;

      // Cascading lerp for breadcrumb trail dots
      let prevX = mouseX;
      let prevY = mouseY;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const pt = trail[i];
        pt.x += (prevX - pt.x) * 0.34;
        pt.y += (prevY - pt.y) * 0.34;
        prevX = pt.x;
        prevY = pt.y;

        const el = trailRefs.current[i];
        if (el) {
          const dist = Math.hypot(mouseX - pt.x, mouseY - pt.y);
          const motionAlpha = visible ? Math.min(1, dist / 14) * (1 - i / TRAIL_COUNT) * 0.55 : 0;
          el.style.opacity = motionAlpha.toFixed(3);
          el.style.transform = `translate3d(${pt.x}px, ${pt.y}px, 0) translate(-50%, -50%)`;
        }
      }

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
          pressed ? 0.75 : 1
        })`;
      }

      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? '1' : '0';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${scale.toFixed(
          3
        )})`;
        ringRef.current.dataset.hover = hovering ? 'true' : 'false';
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9998] overflow-hidden">
      {/* Subtle fading trail dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          style={{
            width: `${Math.max(2, 4 - i * 0.4)}px`,
            height: `${Math.max(2, 4 - i * 0.4)}px`,
            opacity: 0,
          }}
          className="fixed top-0 left-0 rounded-full bg-slate-600/60 dark:bg-slate-200/70 will-change-transform"
        />
      ))}

      {/* Spring-lagging outer ring */}
      <span
        ref={ringRef}
        data-hover="false"
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-7 w-7 rounded-full border border-slate-700/45 dark:border-slate-200/55 data-[hover=true]:border-teal-600/80 dark:data-[hover=true]:border-teal-400/80 data-[hover=true]:bg-teal-500/10 transition-colors duration-200 will-change-transform"
      />

      {/* Crisp pointer dot */}
      <span
        ref={dotRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-slate-900 dark:bg-white shadow-[0_0_8px_rgba(45,212,191,0.55)] will-change-transform"
      />
    </div>
  );
}
