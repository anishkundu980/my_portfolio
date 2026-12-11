"use client";

import { useEffect, useRef } from "react";

export default function ParticleField() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!container || !canvas || !ctx) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const stripeSpacing = 26;
    const segStep = 22;
    const radius = 210;
    const strength = 20;

    const resize = () => {
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("resize", resize);

    const cursor = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    const updateTarget = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      if (
        clientY < rect.top ||
        clientY > rect.bottom ||
        clientX < rect.left ||
        clientX > rect.right
      ) {
        cursor.active = false;
        cursor.targetX = -1000;
        cursor.targetY = -1000;
        return;
      }
      cursor.targetX = clientX - rect.left;
      cursor.targetY = clientY - rect.top;
      cursor.active = true;
    };

    const onPointerMove = (e: PointerEvent) => updateTarget(e.clientX, e.clientY);
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updateTarget(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onPointerLeave = () => {
      cursor.active = false;
      cursor.targetX = -1000;
      cursor.targetY = -1000;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    const warpX = (baseX: number, baseY: number) => {
      if (prefersReducedMotion || cursor.x < -400) {
        return { x: baseX, y: baseY, influence: 0 };
      }
      const dx = baseX - cursor.x;
      const dy = baseY - cursor.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.001 && dist < radius) {
        const force = Math.pow((radius - dist) / radius, 2);
        return {
          x: baseX + (dx / dist) * force * strength,
          y: baseY,
          influence: force,
        };
      }

      return { x: baseX, y: baseY, influence: 0 };
    };

    let rafId = 0;

    const render = () => {
      cursor.x += (cursor.targetX - cursor.x) * 0.075;
      cursor.y += (cursor.targetY - cursor.y) * 0.075;

      const cursorActive = !prefersReducedMotion && cursor.x > -400;

      if (spotlightRef.current) {
        if (cursorActive) {
          spotlightRef.current.style.opacity = "1";
          spotlightRef.current.style.background = `radial-gradient(520px circle at ${cursor.x.toFixed(1)}px ${cursor.y.toFixed(1)}px, rgba(255, 69, 0, 0.1), rgba(255, 42, 0, 0.03) 45%, transparent 72%)`;
        } else {
          spotlightRef.current.style.opacity = "0";
        }
      }

      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / stripeSpacing) + 2;
      const vSteps = Math.ceil(height / segStep) + 2;

      // 1. Subtle alternating vertical velvet-curtain bands
      ctx.fillStyle = "rgba(255, 255, 255, 0.016)";
      for (let c = 0; c < cols - 1; c += 2) {
        const x1 = (c - 1) * stripeSpacing;
        const x2 = x1 + stripeSpacing;

        if (!cursorActive || x2 < cursor.x - radius || x1 > cursor.x + radius) {
          ctx.fillRect(x1, 0, stripeSpacing, height);
        } else {
          ctx.beginPath();
          for (let r = 0; r <= vSteps; r++) {
            const py = (r - 1) * segStep;
            const p = warpX(x1, py);
            if (r === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
          }
          for (let r = vSteps; r >= 0; r--) {
            const py = (r - 1) * segStep;
            const p = warpX(x2, py);
            ctx.lineTo(p.x, p.y);
          }
          ctx.closePath();
          ctx.fill();
        }
      }

      // 2. Vertical striped lines only (batched outside cursor, gently warped inside)
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255, 69, 0, 0.085)";
      ctx.beginPath();
      for (let c = 0; c < cols; c += 2) {
        const baseX = (c - 1) * stripeSpacing;
        if (!cursorActive || Math.abs(baseX - cursor.x) > radius) {
          ctx.moveTo(baseX, 0);
          ctx.lineTo(baseX, height);
        }
      }
      ctx.stroke();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.042)";
      ctx.beginPath();
      for (let c = 1; c < cols; c += 2) {
        const baseX = (c - 1) * stripeSpacing;
        if (!cursorActive || Math.abs(baseX - cursor.x) > radius) {
          ctx.moveTo(baseX, 0);
          ctx.lineTo(baseX, height);
        }
      }
      ctx.stroke();

      if (cursorActive) {
        for (let c = 0; c < cols; c++) {
          const baseX = (c - 1) * stripeSpacing;
          if (Math.abs(baseX - cursor.x) <= radius) {
            const isAccentStripe = c % 2 === 0;
            for (let r = 0; r < vSteps; r++) {
              const yA = (r - 1) * segStep;
              const yB = r * segStep;
              const pA = warpX(baseX, yA);
              const pB = warpX(baseX, yB);
              const inf = Math.max(pA.influence, pB.influence);

              ctx.lineWidth = 1;
              if (inf > 0.02) {
                ctx.strokeStyle = isAccentStripe
                  ? `rgba(255, 69, 0, ${(0.09 + inf * 0.22).toFixed(3)})`
                  : `rgba(255, 160, 110, ${(0.045 + inf * 0.14).toFixed(3)})`;
              } else {
                ctx.strokeStyle = isAccentStripe
                  ? "rgba(255, 69, 0, 0.085)"
                  : "rgba(255, 255, 255, 0.042)";
              }
              ctx.beginPath();
              ctx.moveTo(pA.x, pA.y);
              ctx.lineTo(pB.x, pB.y);
              ctx.stroke();
            }
          }
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#040404]"
      aria-hidden="true"
    >
      {/* Subtle Dark Orange Atmospheric Depth */}
      <div
        className="absolute -top-36 -right-24 w-[480px] h-[480px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 69, 0, 0.11) 0%, rgba(255, 42, 0, 0.03) 48%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-[48%] -left-44 w-[420px] h-[420px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 77, 0, 0.07) 0%, transparent 72%)",
        }}
      />

      {/* Vertical-Only Striped Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 opacity-75" />

      {/* Gentle Cursor Spotlight */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-500 opacity-0"
      />

      {/* Dark Scrim & Edge Vignette for High Text Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 38% 52%, rgba(4, 4, 4, 0.38) 0%, rgba(4, 4, 4, 0.3) 55%, rgba(4, 4, 4, 0.82) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: "linear-gradient(to bottom, transparent, #050505)",
        }}
      />
    </div>
  );
}
