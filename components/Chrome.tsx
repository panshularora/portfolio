"use client";

import { SplitLink } from "@/components/SplitLink";
import { nav, person } from "@/lib/content";
import { captureUtm } from "@/lib/utm";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Chrome() {
  const [theme, setTheme] = useState<"night" | "day">("night");
  const [banner, setBanner] = useState(true);
  const [menu, setMenu] = useState(false);
  const [hash, setHash] = useState("work");
  const [progress, setProgress] = useState(0);
  const [top, setTop] = useState(false);

  useEffect(() => {
    captureUtm();
    const stored = localStorage.getItem("pa-theme") as "night" | "day" | null;
    if (stored) {
      setTheme(stored);
      document.documentElement.dataset.theme = stored;
    }
    if (localStorage.getItem("pa-banner") === "0" || sessionStorage.getItem("pa-banner") === "0") {
      setBanner(false);
    }

    const killPortal = () => {
      document.querySelectorAll("nextjs-portal, #__next-build-watcher, [data-nextjs-toast]").forEach((el) => {
        el.remove();
      });
    };
    killPortal();
    const obs = new MutationObserver(killPortal);
    obs.observe(document.documentElement, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setTop(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["top", ...nav.map((n) => n.id)];
    const nodes = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (vis?.target.id) setHash(vis.target.id);
      },
      { rootMargin: "0px 0px -55% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = theme === "night" ? "day" : "night";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("pa-theme", next);
  };

  return (
    <>
      {banner ? (
        <div className="banner" role="region" aria-label="Announcement">
          <span>{person.availability}</span>
          <button
            type="button"
            aria-label="Dismiss announcement banner"
            onClick={() => {
              setBanner(false);
              localStorage.setItem("pa-banner", "0");
              sessionStorage.setItem("pa-banner", "0");
            }}
          >
            close
          </button>
        </div>
      ) : null}

      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      <header className="topbar">
        <Link className="brand" href="/#top" aria-label="Panshul Arora - Back to top">
          {person.short}
        </Link>
        <nav aria-label="Main Navigation">
          {nav.map((n) => (
            <SplitLink key={n.id} href={n.href} className={hash === n.id ? "on" : ""}>
              {n.label}
            </SplitLink>
          ))}
        </nav>
        <div className="top-actions">
          <button
            className="icon-btn"
            type="button"
            aria-label={theme === "night" ? "Switch to light theme" : "Switch to dark theme"}
            onClick={toggleTheme}
          >
            {theme === "night" ? "light" : "dark"}
          </button>
          <button
            className="icon-btn mobile-only"
            type="button"
            aria-label={menu ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenu((v) => !v)}
          >
            menu
          </button>
        </div>
      </header>

      {menu ? (
        <div className="mobile-nav-panel" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-nav-links">
            {nav.map((n) => (
              <a
                key={n.id}
                href={n.href}
                className={hash === n.id ? "on" : ""}
                onClick={() => setMenu(false)}
              >
                {n.label}
              </a>
            ))}
          </div>
          <div className="mobile-nav-foot">
            <a
              href={`mailto:${person.email}`}
              className="mobile-nav-email"
              aria-label={`Send email to ${person.email}`}
            >
              {person.email}
            </a>
          </div>
        </div>
      ) : null}

      {top ? (
        <button
          className="icon-btn top-floating"
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          top
        </button>
      ) : null}
    </>
  );
}
