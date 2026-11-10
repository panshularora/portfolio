"use client";

import { PointerEvent, type ReactNode } from "react";

export type Rect = { x: number; y: number; w: number; h: number };
export type Snap = "left" | "right" | "max";

type Props = {
  title: string;
  rect: Rect;
  z: number;
  maximized: boolean;
  active?: boolean;
  onFocus: () => void;
  onChange: (rect: Rect) => void;
  onClose: () => void;
  onMin: () => void;
  onMax: () => void;
  onUnmax: (rect: Rect) => void;
  onSnap: (kind: Snap) => void;
  onSnapHint: (kind: Snap | null) => void;
  flush?: boolean;
  children: ReactNode;
};

function hintAt(x: number, y: number): Snap | null {
  if (x <= 8) return "left";
  if (x >= window.innerWidth - 8) return "right";
  if (y <= 4) return "max";
  return null;
}

export function WindowFrame({
  title,
  rect,
  z,
  maximized,
  active = true,
  onFocus,
  onChange,
  onClose,
  onMin,
  onMax,
  onUnmax,
  onSnap,
  onSnapHint,
  flush,
  children,
}: Props) {
  const drag = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus();
    let current = rect;
    if (maximized) {
      const w = Math.min(1040, window.innerWidth - 128);
      const h = Math.min(700, window.innerHeight - 72);
      current = {
        x: Math.max(0, Math.min(e.clientX - Math.round(w / 2), window.innerWidth - w)),
        y: 0,
        w,
        h,
      };
      onUnmax(current);
    }
    const sx = e.clientX - current.x;
    const sy = e.clientY - current.y;
    let hint: Snap | null = null;
    const move = (ev: PointerEvent | globalThis.PointerEvent) => {
      hint = hintAt(ev.clientX, ev.clientY);
      onSnapHint(hint);
      const x = Math.max(0, Math.min(window.innerWidth - 160, ev.clientX - sx));
      const y = Math.max(0, Math.min(window.innerHeight - 40 - 32, ev.clientY - sy));
      current = { ...current, x, y };
      onChange(current);
    };
    const up = () => {
      if (hint) onSnap(hint);
      onSnapHint(null);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const resize = (e: PointerEvent, edges: string) => {
    if (maximized) return;
    e.stopPropagation();
    onFocus();
    const start = { ...rect, cx: e.clientX, cy: e.clientY };
    const move = (ev: globalThis.PointerEvent) => {
      const dx = ev.clientX - start.cx;
      const dy = ev.clientY - start.cy;
      let { x, y, w, h } = start;
      if (edges.includes("e")) w = Math.max(360, start.w + dx);
      if (edges.includes("s")) h = Math.max(220, start.h + dy);
      if (edges.includes("w")) {
        w = Math.max(360, start.w - dx);
        x = start.x + start.w - w;
      }
      if (edges.includes("n")) {
        h = Math.max(220, start.h - dy);
        y = start.y + start.h - h;
      }
      x = Math.max(0, x);
      y = Math.max(0, y);
      w = Math.min(Math.max(360, w), window.innerWidth - x);
      h = Math.min(Math.max(220, h), window.innerHeight - 40 - y);
      onChange({ x, y, w, h });
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  const style = maximized
    ? { inset: "0 0 40px 0", width: "auto", height: "auto", zIndex: z }
    : { left: rect.x, top: rect.y, width: rect.w, height: rect.h, zIndex: z };

  const cls = ["win", maximized ? "max" : "", active ? "active" : "idle"].filter(Boolean).join(" ");

  return (
    <section
      className={cls}
      style={style}
      role="dialog"
      aria-label={title}
      onPointerDown={onFocus}
    >
      <header
        className="titlebar"
        onPointerDown={drag}
        onDoubleClick={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          onMax();
        }}
      >
        <strong>{title}</strong>
        <span className="grow" />
        <div className="chrome-btns">
          <button type="button" aria-label={`Minimize ${title}`} onClick={onMin}>
            <i className="g min" />
          </button>
          <button type="button" aria-label={maximized ? `Restore ${title}` : `Maximize ${title}`} onClick={onMax}>
            <i className={maximized ? "g restore" : "g max"} />
          </button>
          <button type="button" className="x" aria-label={`Close ${title}`} onClick={onClose}>
            <i className="g close" />
          </button>
        </div>
      </header>
      <div className={flush ? "win-body flush" : "win-body"}>{children}</div>
      {(["n", "s", "e", "w", "nw", "ne", "sw", "se"] as const).map((edge) => (
        <div key={edge} className={`resize ${edge}`} onPointerDown={(e) => resize(e, edge)} />
      ))}
    </section>
  );
}
