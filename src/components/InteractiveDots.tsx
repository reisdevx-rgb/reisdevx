import { useEffect, useRef } from "react";

type Dot = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  phase: number;
};

export function InteractiveDots() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let raf = 0;
    let isRunning = false;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const spacing = 38;
    const radius = 1.4;
    const influence = 110;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    const draw = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const { x: mx, y: my } = mouseRef.current;

      for (const dot of dots) {
        if (animate) {
          const floatX =
            Math.sin(time * 0.0018 + dot.phase) * 10 +
            Math.cos(time * 0.0009 + dot.phase * 1.7) * 5;
          const floatY =
            Math.cos(time * 0.0015 + dot.phase) * 10 +
            Math.sin(time * 0.0011 + dot.phase * 1.3) * 5;
          const dx = dot.x - mx;
          const dy = dot.y - my;
          const distance = Math.hypot(dx, dy);

          if (distance < influence) {
            const force = (1 - distance / influence) * 5;
            const angle = Math.atan2(dy, dx);
            dot.vx += Math.cos(angle) * force * 0.6;
            dot.vy += Math.sin(angle) * force * 0.6;
          }

          dot.vx += (dot.ox + floatX - dot.x) * 0.03;
          dot.vy += (dot.oy + floatY - dot.y) * 0.03;
          dot.vx *= 0.88;
          dot.vy *= 0.88;
          dot.x += dot.vx;
          dot.y += dot.vy;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(120, 160, 220, 0.35)";
        ctx.fill();
      }
    };

    const stop = () => {
      isRunning = false;
      cancelAnimationFrame(raf);
    };

    const tick = (time: number) => {
      if (!isRunning || document.hidden) return;
      draw(time, true);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (isRunning || document.hidden || reducedMotion.matches || coarsePointer.matches) return;
      isRunning = true;
      raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      // Reset transform instead of accumulating scale() on every resize.
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots = [];
      const cols = Math.ceil(width / spacing);
      const rows = Math.ceil(height / spacing);
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let column = 0; column < cols; column += 1) {
        for (let row = 0; row < rows; row += 1) {
          const x = offsetX + column * spacing;
          const y = offsetY + row * spacing;
          dots.push({
            x, y, ox: x, oy: y, vx: 0, vy: 0,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      if (reducedMotion.matches || coarsePointer.matches) {
        stop();
        draw(0, false);
      } else {
        start();
      }
    };

    const onMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = event.clientX - rect.left;
      mouseRef.current.y = event.clientY - rect.top;
    };
    const onLeave = () => {
      mouseRef.current = { x: -9999, y: -9999 };
    };
    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMotionChange = () => resize();
    const onPointerChange = () => resize();

    resize();
    const resizeObserver = "ResizeObserver" in window
      ? new ResizeObserver(resize)
      : null;
    if (resizeObserver && canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.addEventListener("change", onMotionChange);
    coarsePointer.addEventListener("change", onPointerChange);

    return () => {
      stop();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotion.removeEventListener("change", onMotionChange);
      coarsePointer.removeEventListener("change", onPointerChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
