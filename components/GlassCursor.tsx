"use client";

import { useEffect, useRef } from "react";

export function GlassCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;

    document.documentElement.classList.add("has-glass");
    const canvas = canvasRef.current;
    const pointer = pointerRef.current;
    if (!canvas || !pointer) return;

    pointer.hidden = false;

    // --- High-Performance Fluid Canvas Ribbon ---
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const NUM_TRAIL_POINTS = 16;
    const trail: { x: number; y: number }[] = [];
    for (let i = 0; i < NUM_TRAIL_POINTS; i++) {
      trail.push({ x: -100, y: -100 });
    }

    // --- State Variables ---
    const mouse = { x: -100, y: -100 };
    let prevX = -100;
    let tilt = 0;
    let speed = 0;
    let down = false;
    let text = false;
    let hoverType: "none" | "primary" | "cyan" = "none";
    let visible = false;
    let raf = 0;

    let activeInteractive: HTMLElement | null = null;

    const resetActiveElement = () => {
      if (activeInteractive) {
        activeInteractive.style.transform = "";
        activeInteractive.style.removeProperty("--mx");
        activeInteractive.style.removeProperty("--my");
        const inner = activeInteractive.querySelector<HTMLElement>(
          ".social-label, svg, span, b, a"
        );
        if (inner) inner.style.transform = "";
        activeInteractive = null;
      }
    };

    // --- Render Loop ---
    const tick = () => {
      // 1. Calculate Velocity & Dynamic Banking Tilt
      const vx = mouse.x - prevX;
      prevX = mouse.x;
      speed = Math.abs(vx);

      // Bank smoothly into the movement direction (-22deg to +22deg)
      const targetTilt = Math.max(-22, Math.min(22, vx * 1.5));
      tilt += (targetTilt - tilt) * 0.22;

      // 2. Position Velocity Arrow Pointer (hotspot at tip 0,0)
      const scale = down ? 0.84 : 1;
      pointer.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) rotate(${tilt.toFixed(2)}deg) scale(${scale})`;
      pointer.style.opacity = visible && !text ? "1" : "0";

      pointer.classList.toggle("is-btn-primary", hoverType === "primary");
      pointer.classList.toggle("is-cyan", hoverType === "cyan");

      // 3. Fluid Canvas Ribbon Physics
      trail[0].x += (mouse.x - trail[0].x) * 0.45;
      trail[0].y += (mouse.y - trail[0].y) * 0.45;

      for (let i = 1; i < NUM_TRAIL_POINTS; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.42;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.42;
      }

      // Render ribbon curve if active
      ctx.clearRect(0, 0, width, height);

      let totalDist = 0;
      for (let i = 1; i < NUM_TRAIL_POINTS; i++) {
        const dx = trail[i].x - trail[i - 1].x;
        const dy = trail[i].y - trail[i - 1].y;
        totalDist += Math.sqrt(dx * dx + dy * dy);
      }

      if (totalDist > 3 && visible && !text) {
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);

        for (let i = 1; i < NUM_TRAIL_POINTS - 1; i++) {
          const xc = (trail[i].x + trail[i + 1].x) / 2;
          const yc = (trail[i].y + trail[i + 1].y) / 2;
          ctx.quadraticCurveTo(trail[i].x, trail[i].y, xc, yc);
        }
        ctx.lineTo(
          trail[NUM_TRAIL_POINTS - 1].x,
          trail[NUM_TRAIL_POINTS - 1].y
        );

        const grad = ctx.createLinearGradient(
          trail[0].x,
          trail[0].y,
          trail[NUM_TRAIL_POINTS - 1].x,
          trail[NUM_TRAIL_POINTS - 1].y
        );

        if (hoverType === "primary") {
          grad.addColorStop(0, "rgba(255, 77, 46, 0.85)");
          grad.addColorStop(0.5, "rgba(255, 120, 80, 0.5)");
          grad.addColorStop(1, "rgba(255, 77, 46, 0)");
        } else {
          grad.addColorStop(0, "rgba(255, 77, 46, 0.75)");
          grad.addColorStop(0.45, "rgba(126, 203, 255, 0.6)");
          grad.addColorStop(1, "rgba(126, 203, 255, 0)");
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = Math.min(3.5, Math.max(1.5, speed * 0.2));
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowBlur = 6;
        ctx.shadowColor =
          hoverType === "primary"
            ? "rgba(255, 77, 46, 0.4)"
            : "rgba(126, 203, 255, 0.35)";
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // --- Mouse Listeners ---
    const onMove = (e: PointerEvent) => {
      visible = true;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const t = e.target;
      if (!(t instanceof Element)) return;

      text = Boolean(t.closest("input, textarea, [contenteditable='true']"));

      const targetEl = t.closest<HTMLElement>(
        "button, a.btn, a.social, .icon-btn, .tag, a.brand, .split-link, .project, .dock button, .back, a.email-xl, .log, .stamp, summary"
      );

      if (targetEl && !text) {
        const rect = targetEl.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        targetEl.style.setProperty("--mx", `${((x / rect.width) * 100).toFixed(1)}%`);
        targetEl.style.setProperty("--my", `${((y / rect.height) * 100).toFixed(1)}%`);

        // Magnetic 3D tilt
        const isButton =
          targetEl.tagName === "BUTTON" ||
          targetEl.classList.contains("btn") ||
          targetEl.classList.contains("social") ||
          targetEl.classList.contains("icon-btn") ||
          targetEl.classList.contains("back") ||
          targetEl.closest(".dock");

        if (isButton) {
          if (activeInteractive && activeInteractive !== targetEl) resetActiveElement();
          activeInteractive = targetEl;

          const nx = (x - rect.width / 2) / (rect.width / 2 || 1);
          const ny = (y - rect.height / 2) / (rect.height / 2 || 1);

          const isSmall =
            targetEl.classList.contains("social") ||
            targetEl.classList.contains("icon-btn");
          const px = nx * (isSmall ? 6 : 4);
          const py = ny * (isSmall ? 6 : 4);
          const rx = -ny * 5;
          const ry = nx * 5;

          targetEl.style.transform = `perspective(500px) translate3d(${px}px, ${py}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;

          const inner = targetEl.querySelector<HTMLElement>(".social-label, svg, span, b");
          if (inner) {
            inner.style.transform = `translate3d(${nx * 3}px, ${ny * 3}px, 0)`;
          }
        } else if (activeInteractive) {
          resetActiveElement();
        }

        // Differentiated styling
        const isPrimary = targetEl.classList.contains("btn-fill");

        if (isPrimary) {
          hoverType = "primary";
        } else {
          hoverType = "cyan";
        }
      } else {
        if (activeInteractive) resetActiveElement();
        hoverType = "none";
      }
    };

    const onDown = () => {
      down = true;
      if (activeInteractive) {
        activeInteractive.style.transform += " scale(0.96)";
      }
    };

    const onUp = () => {
      down = false;
      if (activeInteractive) {
        activeInteractive.style.transform = activeInteractive.style.transform.replace(
          " scale(0.96)",
          ""
        );
      }
    };

    const onLeave = () => {
      visible = false;
      text = false;
      hoverType = "none";
      resetActiveElement();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      resetActiveElement();
      document.documentElement.classList.remove("has-glass");
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      {/* High-Performance Fluid Canvas Ribbon */}
      <canvas
        ref={canvasRef}
        className="cursor-trail-canvas"
        aria-hidden="true"
      />

      {/* Open Source Precision Velocity Vector Pointer (Tip at 0,0) */}
      <div
        ref={pointerRef}
        className="velocity-pointer"
        hidden
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          className="pointer-arrow"
        >
          {/* Classic precision arrow with tip at (2.5, 1.5) */}
          <path
            d="M2.5 1.5L18.5 12.5L11.5 13.5L8.5 20.5L2.5 1.5Z"
            className="pointer-shape"
          />
        </svg>
      </div>
    </>
  );
}


