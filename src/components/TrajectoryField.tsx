import { useEffect, useRef } from 'react';

interface PointerState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

export function TrajectoryField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    let prefersReducedMotion = motionQuery ? motionQuery.matches : false;

    const theme = { ink: '13, 19, 26', accent: '191, 87, 0' };
    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      theme.ink = styles.getPropertyValue('--canvas-ink').trim() || theme.ink;
      theme.accent =
        styles.getPropertyValue('--canvas-accent').trim() || theme.accent;
    };
    readTheme();
    const colorQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;
    const handleColorChange = () => {
      readTheme();
      if (prefersReducedMotion) drawFrame(0);
    };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer: PointerState = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handlePointerMove = (event: PointerEvent) => {
      if (width <= 0 || height <= 0) return;
      pointer.targetX = event.clientX / width;
      pointer.targetY = event.clientY / height;
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    const drawCrosshair = (x: number, y: number, size: number, alpha: number) => {
      ctx.strokeStyle = `rgba(${theme.ink}, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x, y - size);
      ctx.lineTo(x, y + size);
      ctx.stroke();
    };

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = prefersReducedMotion ? 0 : timeMs * 0.00032;
      const dx = (pointer.x - 0.5) * 48;
      const dy = (pointer.y - 0.5) * 34;

      // Subtle architectural coordinate ticks
      const cols = width < 640 ? 4 : 7;
      const rows = width < 640 ? 5 : 5;
      const padX = width * 0.08;
      const padY = height * 0.1;
      const stepX = (width - padX * 2) / (cols - 1);
      const stepY = (height - padY * 2) / (rows - 1);

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const gx = padX + c * stepX;
          const gy = padY + r * stepY;
          drawCrosshair(gx, gy, 3.5, 0.085);
        }
      }

      // Harmonic sweeping trajectory arcs
      const arcCount = 7;
      const baseStartX = -width * 0.08;
      const baseEndX = width * 1.08;

      for (let i = 0; i < arcCount; i += 1) {
        const isPrimary = i === 2;
        const isPhillies = i === 3;
        const isHighlighted = isPrimary || isPhillies;
        const curveIndex = isPhillies ? 2 : i;
        const ratio = curveIndex / (arcCount - 1);
        const accent = isPhillies ? '232, 24, 40' : theme.accent;
        const offsetY = isPhillies ? Math.min(44, Math.max(24, height * 0.04)) : 0;
        const spread = (ratio - 0.5) * height * 0.44;
        const wave = Math.sin(t + curveIndex * 0.55) * 22;

        const startY = height * 0.72 + spread * 0.55 - dy * (0.35 + ratio * 0.4) + offsetY;
        const cp1X = width * 0.34 + dx * (0.5 + ratio * 0.5);
        const cp1Y = height * 0.12 + spread * 0.85 + wave + dy * 0.65 + offsetY;
        const cp2X = width * 0.72 - dx * 0.45;
        const cp2Y = height * 0.64 + spread * 0.6 - wave * 0.8 - dy * 0.4 + offsetY;
        const endY = height * 0.18 + spread * 0.4 + dy * 0.3 + offsetY;

        ctx.beginPath();
        ctx.moveTo(baseStartX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, baseEndX, endY);

        if (isHighlighted) {
          ctx.strokeStyle = `rgba(${accent}, 0.34)`;
          ctx.lineWidth = 1.75;
        } else {
          const alpha = 0.065 + (1 - Math.abs(ratio - 0.4)) * 0.06;
          ctx.strokeStyle = `rgba(${theme.ink}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();

        // Each marker travels back and forth at its own pace.
        if (isHighlighted) {
          const speed = isPhillies ? 1.2 : 0.85;
          const u = prefersReducedMotion ? 0.68 : (0.5 + 0.36 * Math.sin(t * speed));
          const inv = 1 - u;
          const px =
            inv * inv * inv * baseStartX +
            3 * inv * inv * u * cp1X +
            3 * inv * u * u * cp2X +
            u * u * u * baseEndX;
          const py =
            inv * inv * inv * startY +
            3 * inv * inv * u * cp1Y +
            3 * inv * u * u * cp2Y +
            u * u * u * endY;

          ctx.beginPath();
          ctx.arc(px, py, 9, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accent}, 0.10)`;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 3.25, 0, Math.PI * 2);
          ctx.fillStyle = `rgb(${accent})`;
          ctx.fill();
        }
      }

      // Secondary architectural compass arc anchored near top-right
      const radius = Math.min(width, height) * (width < 640 ? 0.46 : 0.42);
      const centerX = width * 0.86 + dx * 0.28;
      const centerY = height * 0.22 + dy * 0.28;

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, Math.PI * 0.58, Math.PI * 1.18);
      ctx.strokeStyle = `rgba(${theme.ink}, 0.09)`;
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.72, Math.PI * 0.65, Math.PI * 1.12);
      ctx.strokeStyle = `rgba(${theme.accent}, 0.16)`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    let rafId = 0;

    const tick = (now: number) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;
      drawFrame(now);
      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      window.cancelAnimationFrame(rafId);
      if (prefersReducedMotion) {
        drawFrame(0);
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      resize();
      if (prefersReducedMotion) drawFrame(0);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', handleMotionChange);
    }

    if (colorQuery && colorQuery.addEventListener) {
      colorQuery.addEventListener('change', handleColorChange);
    }

    startLoop();

    return () => {
      if (colorQuery && colorQuery.removeEventListener) {
        colorQuery.removeEventListener('change', handleColorChange);
      }
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      if (motionQuery && motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', handleMotionChange);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="trajectory-canvas" aria-hidden="true" />;
}
