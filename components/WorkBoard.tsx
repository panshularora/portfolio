"use client";

import { featured, System } from "@/lib/content";
import Link from "next/link";
import { PointerEvent, useRef } from "react";

const covers: Record<string, string> = {
  neuroread: "/covers/neuroread.jpg",
  contextmind: "/covers/contextmind.jpg",
  dataforge: "/covers/dataforge.jpg",
  flora: "/covers/flora.jpg",
};

function Row({ s, i }: { s: System; i: number }) {
  const img = useRef<HTMLImageElement>(null);
  const row = useRef<HTMLAnchorElement>(null);

  const move = (e: PointerEvent) => {
    const el = img.current;
    const box = row.current;
    if (!el || !box) return;
    const r = box.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.transform = `translate3d(${x - 160}px, ${y - 110}px, 0)`;
  };

  return (
    <Link
      ref={row}
      href={`/systems/${s.slug}`}
      className="work-row"
      onPointerMove={move}
    >
      <span className="work-idx">{String(i + 1).padStart(2, "0")}</span>
      <span className="work-name">{s.name}</span>
      <span className="work-meta">
        {s.year} · {s.kind}
      </span>
      <img
        ref={img}
        className="work-float"
        src={covers[s.slug] ?? covers.neuroread}
        alt=""
      />
    </Link>
  );
}

export function WorkBoard() {
  return (
    <section id="work" className="work-board">
      <p className="kicker">Selected work</p>
      {featured.map((s, i) => (
        <Row key={s.slug} s={s} i={i} />
      ))}
    </section>
  );
}
