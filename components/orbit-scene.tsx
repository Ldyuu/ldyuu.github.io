"use client";

import { useEffect, useRef } from "react";

const TWO_PI = Math.PI * 2;
const MAX_PIXEL_RATIO = 2;
const ORBIT_ANGLE = -0.24;
const STARDUST = [[.17, .28, 1], [.31, .73, 2], [.39, .18, 2], [.64, .81, 1], [.78, .24, 3], [.91, .62, 2]] as const;
const ORBITS = [
  { width: 0.39, height: 0.27, opacity: 0.28, velocity: 0.000095, offset: 2.4 },
  { width: 0.33, height: 0.225, opacity: 0.17, velocity: -0.00011, offset: 5.7 },
  { width: 0.29, height: 0.19, opacity: 0.10, velocity: 0.00014, offset: 3.3 },
] as const;

function drawScene(ctx: CanvasRenderingContext2D, size: { width: number; height: number }, time: number) {
  ctx.clearRect(0, 0, size.width, size.height);
  ctx.fillStyle = "rgba(203, 223, 243, .42)";
  for (const [x, y, depth] of STARDUST) {
    const drift = Math.sin(time * .00017 + y * TWO_PI) * depth;
    ctx.fillRect(size.width * x + drift, size.height * y + drift * .36, 1, 1);
  }
  ctx.save();
  ctx.translate(size.width * 0.58, size.height * 0.48);
  ctx.rotate(ORBIT_ANGLE);
  for (const orbit of ORBITS) {
    const long = size.width * orbit.width;
    const short = size.height * orbit.height;
    const phase = time * orbit.velocity + orbit.offset;
    ctx.strokeStyle = `rgba(229, 201, 139, ${orbit.opacity})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, long, short, 0, 0, TWO_PI);
    ctx.stroke();
    ctx.fillStyle = orbit.velocity < 0 ? "#81d8ed" : "#e5c98b";
    ctx.beginPath();
    ctx.arc(Math.cos(phase) * long, Math.sin(phase) * short, 2.2, 0, TWO_PI);
    ctx.fill();
  }
  ctx.restore();
}

export function OrbitScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const started = performance.now();
    let size = { width: 0, height: 0 };

    const loop = (time: number) => {
      drawScene(ctx, size, time - started);
      frame = requestAnimationFrame(loop);
    };

    const refresh = () => {
      cancelAnimationFrame(frame);
      const { width, height } = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO);
      size = { width, height };
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawScene(ctx, size, 0);
      if (!reduce.matches) frame = requestAnimationFrame(loop);
    };

    const observer = new ResizeObserver(refresh);
    observer.observe(canvas);
    reduce.addEventListener("change", refresh);
    return () => {
      observer.disconnect();
      reduce.removeEventListener("change", refresh);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} className="orbit-scene" aria-hidden="true" />;
}
