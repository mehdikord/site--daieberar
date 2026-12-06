"use client";

import { useEffect, useRef } from "react";

type Ember = { x: number; y: number; r: number; vy: number; vx: number; life: number; max: number; hue: number; seed: number };

/** Rising coal embers. Canvas-only, pauses off-screen and under reduced motion. */
export function Embers({ density = 1, className }: { density?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let embers: Ember[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const spawn = (initial = false): Ember => {
      const max = 4 + Math.random() * 6;
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.35 + Math.random() * 1.1,
        vx: (Math.random() - 0.5) * 0.3,
        life: initial ? Math.random() * max : 0,
        max,
        hue: 22 + Math.random() * 22,
        seed: Math.random() * 1000,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000) * density);
      embers = Array.from({ length: count }, () => spawn(true));
    };

    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3);
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < embers.length; i++) {
        const e = embers[i];
        e.life += 0.016 * dt;
        e.y -= e.vy * dt;
        e.x += (e.vx + Math.sin((now + e.seed) / 700) * 0.25) * dt;
        const t = e.life / e.max;
        if (t >= 1 || e.y < -10) {
          embers[i] = spawn();
          continue;
        }
        const alpha = Math.sin(Math.PI * t) * (0.55 + 0.45 * Math.sin((now + e.seed * 7) / 90));
        const radius = e.r * (1 + 2.6 * (1 - t));
        const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, radius * 3);
        g.addColorStop(0, `hsla(${e.hue + 18}, 100%, 72%, ${alpha})`);
        g.addColorStop(0.35, `hsla(${e.hue}, 100%, 55%, ${alpha * 0.55})`);
        g.addColorStop(1, `hsla(${e.hue - 10}, 100%, 40%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(e.x, e.y, radius * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
