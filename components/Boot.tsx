"use client";

import { featured } from "@/lib/content";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

export function Boot({ onDone }: { onDone: () => void }) {
  const fill = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const names = featured.map((s) => s.name);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      onDone();
      return;
    }

    const obj = { t: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(root.current, {
          yPercent: -100,
          duration: 0.7,
          ease: "power3.inOut",
          onComplete: onDone,
        });
      },
    });
    tl.to(obj, {
      t: 1,
      duration: 2.1,
      ease: "power2.inOut",
      onUpdate: () => {
        setPct(Math.round(obj.t * 100));
        if (fill.current) fill.current.style.width = `${obj.t * 100}%`;
      },
    });
    return () => {
      tl.kill();
    };
  }, [onDone]);

  return (
    <div className="loader" ref={root} role="status" aria-live="polite">
      <div className="loader-inner">
        <p className="loader-name">Panshul</p>
        <div className="track" aria-hidden>
          <div className="fill" ref={fill} />
        </div>
        <div className="track-label">
          <span>{names.join("  /  ")}</span>
          <span>{String(pct).padStart(3, "0")}</span>
        </div>
        <button
          className="btn"
          style={{ marginTop: "1.2rem" }}
          type="button"
          aria-label="Skip intro animation"
          onClick={onDone}
        >
          Skip
        </button>
      </div>
    </div>
  );
}
