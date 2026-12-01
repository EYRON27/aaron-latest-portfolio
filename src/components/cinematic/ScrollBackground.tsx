import { useEffect, useRef } from 'react';

/**
 * Anamorphic 70mm Atmospheric Cinema Canvas:
 * - Deep obsidian theater backdrop (or warm silver-gelatin darkroom light in Light Mode)
 * - Volumetric diagonal cinema projector light shaft
 * - Subtle horizontal anamorphic lens flare that shifts color temperature smoothly per Act
 * - Drifting cinema dust motes caught in the projector beam
 */
const ACT_PALETTES = [
  { flare: [245, 166, 56], rim: [96, 165, 250] },   // Act I: Warm Tungsten & Anamorphic Blue
  { flare: [240, 154, 54], rim: [52, 211, 153] },   // Act II: Amber & Emerald
  { flare: [52, 211, 153], rim: [245, 166, 56] },   // Act III: Active Emerald & Gold
  { flare: [167, 139, 250], rim: [245, 166, 56] },  // Act IV: Violet Archive & Tungsten
  { flare: [56, 189, 248], rim: [245, 166, 56] },   // Act V: Cyan Rig & Amber
  { flare: [249, 115, 22], rim: [167, 139, 250] },  // Act VI: Premiere Gold & Dusk
  { flare: [245, 158, 11], rim: [244, 114, 182] },  // Act VII: Golden Finale
];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

const ScrollBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let W = 0;
    let H = 0;
    let t = 0;
    let smoothScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let mx = 0.5;
    let my = 0.5;

    type Mote = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      phase: number;
      depth: number;
    };

    let motes: Mote[] = [];

    const resize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const count = W < 768 ? 35 : 85;
      motes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -Math.random() * 0.18 - 0.04,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.45 + 0.12,
        phase: Math.random() * Math.PI * 2,
        depth: Math.random() * 0.7 + 0.3,
      }));
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
    };
    const onMove = (e: MouseEvent) => {
      mx = e.clientX / Math.max(window.innerWidth, 1);
      my = e.clientY / Math.max(window.innerHeight, 1);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });

    const draw = () => {
      t += 0.008;
      smoothScroll = lerp(smoothScroll, targetScroll, 0.07);
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(smoothScroll / maxScroll, 0), 1);

      const slot = progress * (ACT_PALETTES.length - 1);
      const idxA = Math.min(Math.floor(slot), ACT_PALETTES.length - 2);
      const idxB = idxA + 1;
      const localT = slot - idxA;

      const pa = ACT_PALETTES[idxA];
      const pb = ACT_PALETTES[idxB];
      const fR = Math.round(lerp(pa.flare[0], pb.flare[0], localT));
      const fG = Math.round(lerp(pa.flare[1], pb.flare[1], localT));
      const fB = Math.round(lerp(pa.flare[2], pb.flare[2], localT));
      const rR = Math.round(lerp(pa.rim[0], pb.rim[0], localT));
      const rG = Math.round(lerp(pa.rim[1], pb.rim[1], localT));
      const rB = Math.round(lerp(pa.rim[2], pb.rim[2], localT));

      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, W, H);

      // 1. Volumetric Top Projector Spotlight Cone
      const coneX = W * (0.5 + (mx - 0.5) * 0.12);
      const coneGrad = ctx.createRadialGradient(coneX, -H * 0.15, 20, coneX, H * 0.45, Math.max(W, H) * 0.85);
      if (isDark) {
        coneGrad.addColorStop(0, `rgba(${fR},${fG},${fB},0.13)`);
        coneGrad.addColorStop(0.45, `rgba(${rR},${rG},${rB},0.04)`);
        coneGrad.addColorStop(1, 'rgba(0,0,0,0)');
      } else {
        coneGrad.addColorStop(0, `rgba(${fR},${fG},${fB},0.1)`);
        coneGrad.addColorStop(0.5, `rgba(${rR},${rG},${rB},0.035)`);
        coneGrad.addColorStop(1, 'rgba(255,255,255,0)');
      }
      ctx.fillStyle = coneGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. Signature Horizontal Anamorphic Lens Flare Streak
      const flareY = H * (0.28 + Math.sin(t * 0.4) * 0.04 + (my - 0.5) * 0.06);
      const flareGrad = ctx.createLinearGradient(0, flareY, W, flareY);
      const streakAlpha = isDark ? 0.14 : 0.09;
      flareGrad.addColorStop(0, 'rgba(0,0,0,0)');
      flareGrad.addColorStop(0.22, `rgba(${rR},${rG},${rB},${streakAlpha * 0.45})`);
      flareGrad.addColorStop(0.5, `rgba(${fR},${fG},${fB},${streakAlpha})`);
      flareGrad.addColorStop(0.78, `rgba(${rR},${rG},${rB},${streakAlpha * 0.45})`);
      flareGrad.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.save();
      ctx.fillStyle = flareGrad;
      ctx.fillRect(0, flareY - 1.5, W, 3);
      // Soft anamorphic halo band
      const haloGrad = ctx.createLinearGradient(0, flareY - 60, 0, flareY + 60);
      haloGrad.addColorStop(0, 'rgba(0,0,0,0)');
      haloGrad.addColorStop(0.5, `rgba(${fR},${fG},${fB},${isDark ? 0.032 : 0.025})`);
      haloGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, flareY - 60, W, 120);
      ctx.restore();

      // 3. Cinema Projector Dust Motes
      motes.forEach((m) => {
        m.x += m.vx + Math.sin(t + m.phase) * 0.08;
        m.y += m.vy;
        const drawY = ((m.y - smoothScroll * 0.09 * m.depth) % H + H) % H;
        if (m.x < 0) m.x = W;
        if (m.x > W) m.x = 0;
        const twinkle = 0.55 + Math.sin(t * 2.2 + m.phase) * 0.45;
        ctx.beginPath();
        ctx.arc(m.x, drawY, m.r, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(${fR},${fG},${fB},${m.alpha * twinkle})`
          : `rgba(${Math.round(fR * 0.7)},${Math.round(fG * 0.6)},${Math.round(fB * 0.4)},${m.alpha * 0.45 * twinkle})`;
        ctx.fill();
      });

      // 4. Subtle Cinema Edge Vignette (Dark Mode)
      if (isDark) {
        const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.35, W * 0.5, H * 0.5, Math.max(W, H) * 0.78);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, 'rgba(2,2,4,0.68)');
        ctx.fillStyle = vig;
        ctx.fillRect(0, 0, W, H);
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      />
      {/* Ultra-fine 35mm Film Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[1] editorial-grain opacity-75 dark:opacity-90"
        aria-hidden="true"
      />
    </>
  );
};

export default ScrollBackground;
