"use client";

import { nav, person } from "@/lib/content";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function InspectRail() {
  const path = usePathname();
  const [hash, setHash] = useState("index");

  useEffect(() => {
    const ids = nav.map((n) => n.id);
    const syncHash = () => {
      const fromUrl = window.location.hash.replace("#", "");
      if (fromUrl) setHash(fromUrl);
    };
    syncHash();

    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setHash(visible.target.id);
      },
      { rootMargin: "0px 0px -55% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((n) => io.observe(n));
    window.addEventListener("hashchange", syncHash);
    return () => {
      io.disconnect();
      window.removeEventListener("hashchange", syncHash);
    };
  }, [path]);

  return (
    <aside className="rail">
      <div className="rail-mark">inspect</div>
      <nav aria-label="Site">
        {nav.map((item) => (
          <a
            key={item.id}
            href={item.href}
            aria-current={path === "/" && hash === item.id ? "true" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>
      <div className="rail-foot">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-cmdk"))}
        >
          ctrl-k
        </button>
        <a href={person.github}>GitHub</a>
        <a href={person.resume}>Resume</a>
      </div>
    </aside>
  );
}
