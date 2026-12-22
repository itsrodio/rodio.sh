"use client";

import { useEffect, useRef } from "react";

export function DotGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let fgColor = "#2D68C4";

    const spacing = 32; // шаг сетки (px)
    const radius = 160; // радиус реакции на курсор/палец
    const maxPush = 24; // сила отталкивания (px)

    const targetPointer = { x: -1000, y: -1000 };
    const currentPointer = { x: -1000, y: -1000 };
    let targetStrength = 0;
    let currentStrength = 0;

    const readThemeColor = () => {
      const val = getComputedStyle(document.documentElement)
        .getPropertyValue("--foreground")
        .trim();
      if (val) fgColor = val;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = e.clientX;
      targetPointer.y = e.clientY;
      targetStrength = 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      targetPointer.x = e.clientX;
      targetPointer.y = e.clientY;
      currentPointer.x = e.clientX;
      currentPointer.y = e.clientY;
      targetStrength = 1;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") targetStrength = 0;
    };

    const onPointerLeave = () => {
      targetStrength = 0;
    };

    resize();
    readThemeColor();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    const observer = new MutationObserver(readThemeColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class", "style"],
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = prefersReducedMotion ? 0 : (now - start) * 0.001;

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.14;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.14;
      currentStrength += (targetStrength - currentStrength) * 0.08;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = fgColor;

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const baseX = offsetX + i * spacing;
          const baseY = offsetY + j * spacing;

          const dx = baseX - currentPointer.x;
          const dy = baseY - currentPointer.y;
          const dist = Math.hypot(dx, dy);

          // Плавное затухание влияния (как smoothstep)
          let influence = 0;
          if (dist < radius && currentStrength > 0.001) {
            const n = 1 - dist / radius;
            influence = n * n * (3 - 2 * n) * currentStrength;
          }

          // Сдвигаем реальную позицию точки — форма всегда остаётся идеальным кругом
          let x = baseX;
          let y = baseY;
          if (dist > 0.001 && influence > 0) {
            x += (dx / dist) * influence * maxPush;
            y += (dy / dist) * influence * maxPush;
          }

          // Лёгкое дыхание в покое
          const wave = Math.sin(t * 0.9 + i * 0.35 + j * 0.25) * 0.5 + 0.5;
          const dotRadius = 1.2 + wave * 0.15 + influence * 1.6;
          const alpha = 0.16 + wave * 0.05 + influence * 0.52;

          ctx.globalAlpha = Math.min(alpha, 0.78);
          ctx.beginPath();
          ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full pointer-events-none"
    />
  );
}
