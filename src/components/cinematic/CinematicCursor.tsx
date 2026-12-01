import { useEffect, useRef, useState } from 'react';

/**
 * Optical Camera Reticle Cursor — precision cinema viewfinder ring that softly
 * locks onto interactive elements with an anamorphic golden focus halo.
 */
const CinematicCursor = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [locked, setLocked] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth < 768;
    if (isTouch) return;
    setEnabled(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea');
      setLocked(Boolean(interactive));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  if (!enabled) return null;

  const ringSize = pressed ? 26 : locked ? 46 : 34;

  return (
    <>
      {/* Outer Optical Focus Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full transition-[width,height,border-color,background-color] duration-200 flex items-center justify-center"
        style={{
          width: ringSize,
          height: ringSize,
          border: `1px solid ${locked ? 'rgba(245,158,11,0.85)' : 'rgba(245,158,11,0.38)'}`,
          background: locked ? 'rgba(245,158,11,0.08)' : 'transparent',
          boxShadow: locked ? '0 0 24px rgba(245,158,11,0.28)' : 'none',
          willChange: 'transform',
        }}
        aria-hidden="true"
      >
        {/* Subtle horizontal anamorphic ticks */}
        <span
          className="absolute -left-2 w-1.5 h-px transition-opacity duration-200"
          style={{ background: 'rgba(245,158,11,0.65)', opacity: locked ? 1 : 0.4 }}
        />
        <span
          className="absolute -right-2 w-1.5 h-px transition-opacity duration-200"
          style={{ background: 'rgba(245,158,11,0.65)', opacity: locked ? 1 : 0.4 }}
        />
      </div>

      {/* Center Precision Focal Point */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        style={{
          width: pressed ? 7 : 4,
          height: pressed ? 7 : 4,
          background: '#f59e0b',
          boxShadow: '0 0 10px rgba(245,158,11,0.9)',
          willChange: 'transform',
        }}
        aria-hidden="true"
      />
    </>
  );
};

export default CinematicCursor;
