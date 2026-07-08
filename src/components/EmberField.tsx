"use client";

import { useEffect, useRef } from "react";

type Ember = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  drift: number;
  driftSpeed: number;
  life: number;
  decay: number;
  hue: number;
};

/** Canvas field of slowly rising ember particles. Skipped for reduced motion. */
export function EmberField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let embers: Ember[] = [];
    let running = true;
    let raf = 0;

    const spawn = (initial: boolean): Ember => ({
      x: Math.random() * W,
      y: initial ? Math.random() * H : H + 10,
      r: 0.6 + Math.random() * 1.9,
      vx: (Math.random() - 0.5) * 0.3,
      vy: 0.25 + Math.random() * 0.6,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.003 + Math.random() * 0.008,
      life: 1,
      decay: 0.0008 + Math.random() * 0.0018,
      hue: 22 + Math.random() * 18,
    });

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (let i = embers.length - 1; i >= 0; i--) {
        const p = embers[i];
        p.drift += p.driftSpeed;
        p.x += p.vx + Math.sin(p.drift) * 0.35;
        p.y -= p.vy;
        p.life -= p.decay;
        if (p.life <= 0 || p.y < -12) {
          embers[i] = spawn(false);
          continue;
        }
        const alpha = Math.max(0, Math.min(1, p.life)) * 0.85;
        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        glow.addColorStop(0, `hsla(${p.hue}, 92%, 68%, ${alpha})`);
        glow.addColorStop(1, `hsla(${p.hue}, 92%, 50%, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      resize();
      const count = Math.min(70, Math.max(28, Math.round(W / 18)));
      embers = Array.from({ length: count }, () => spawn(true));
      running = true;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(start, 150);
    };
    const onVisibility = () => {
      running = !document.hidden;
      if (running) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        running = entries[0].isIntersecting && !document.hidden;
        if (running) {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0 },
    );

    io.observe(canvas);
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimer);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    />
  );
}
