"use client";

import { featured } from "@/lib/content";
import { useEffect, useState } from "react";

const stages = featured[0]?.stages ?? [];

export function Pipeline() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((n) => (n + 1) % stages.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  if (!stages.length) return null;

  return (
    <div className="pipeline">
      <div className="pipeline-head">
        <span>NeuroRead · live inspect</span>
        <span>
          {String(active + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
        </span>
      </div>
      <div className="stages">
        {stages.map((stage, i) => (
          <button
            key={stage.id}
            type="button"
            className="stage"
            data-active={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
          >
            <b>{stage.label}</b>
            <p>{stage.detail}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
