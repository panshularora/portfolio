"use client";

import { person } from "@/lib/content";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const Stage = dynamic(() => import("@/components/machine/Stage").then((m) => m.Stage), {
  ssr: false,
});

export function Viewport({ ready }: { ready: boolean }) {
  const [explode, setExplode] = useState(0);

  useEffect(() => {
    const el = document.getElementById("chassis");
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const h = el.offsetHeight - window.innerHeight;
      const traveled = -rect.top;
      const t = Math.min(1, Math.max(0, traveled / Math.max(1, h)));
      setExplode(t);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="chassis" className="stage-wrap">
      <div className="stage-sticky">
        <div className="canvas-slot">
          <Stage explode={explode} ready={ready} />
        </div>
        <div className="hud">
          <div className="plate">
            <p className="kicker">{person.serial}</p>
            <h1>{person.name}</h1>
            <p className="lede">{person.sentence}</p>
            <div className="hud-actions">
              <a className="btn btn-fill" href="/#line">
                Explode the line
              </a>
              <a className="btn" href={person.resume}>
                Resume
              </a>
            </div>
          </div>
          <div className="axis">
            <span>
              <b>NR-01</b> mill
            </span>
            <span>
              <b>CM-02</b> gate
            </span>
            <span>
              <b>DF-03</b> bench
            </span>
            <span>
              <b>FL-04</b> tray
            </span>
            <span className="serial">{Math.round(explode * 100)}% open</span>
          </div>
        </div>
      </div>
    </section>
  );
}
