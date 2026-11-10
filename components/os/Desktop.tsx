"use client";

import {
  FinderApp,
  GitHubApp,
  LinkedInApp,
  MessagesApp,
  NotesApp,
  PhotosApp,
  ProjectApp,
  ResumeApp,
  TerminalApp,
} from "@/components/os/Apps";
import { WindowFrame, type Rect, type Snap } from "@/components/os/WindowFrame";
import { WinIcon } from "@/components/os/WinIcon";
import { apps, notes, type AppId, type NoteId } from "@/lib/desktop";
import { person, systems } from "@/lib/content";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./os.css";

gsap.registerPlugin(useGSAP);

function Calendar({ now }: { now: Date }) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const first = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = [
    ...Array.from({ length: first }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  while (cells.length % 7) cells.push(null);
  const big = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const head = now.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  return (
    <div className="cal-fly" onPointerDown={(e) => e.stopPropagation()}>
      <p className="cal-date">{big}</p>
      <p className="cal-head">{head}</p>
      <div className="cal-grid">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <span key={d} className="cal-dow">{d}</span>
        ))}
        {cells.map((day, i) => (
          <span key={i} className={day === now.getDate() ? "cal-day today" : "cal-day"}>{day ?? ""}</span>
        ))}
      </div>
      <p className="cal-agenda">No events</p>
    </div>
  );
}

type Win = {
  id: string;
  app: AppId;
  title: string;
  slug?: string;
  rect: Rect;
  z: number;
  minimized: boolean;
  maximized: boolean;
  prev?: Rect;
};

const desktopApps = apps.filter((a) => a.desktop);
const flushApps = new Set<AppId>(["notes", "finder", "photos", "resume", "terminal"]);

function placeWindow(): Rect {
  const taskbar = 40;
  const gutter = 104;
  const edge = 16;
  const availW = Math.max(360, window.innerWidth - gutter - edge);
  const availH = Math.max(280, window.innerHeight - taskbar - edge * 2);
  const w = Math.min(1040, availW);
  const h = Math.min(700, availH);
  return {
    x: gutter + Math.round((availW - w) / 2),
    y: edge + Math.round((availH - h) / 2),
    w,
    h,
  };
}

function noteFromHash(hash: string): NoteId | null {
  const key = hash.replace(/^#/, "");
  const map: Record<string, NoteId> = {
    work: "projects",
    experience: "experience",
    opensource: "oss",
    contact: "contact",
    "notes/about-me": "about",
    "notes/experience": "experience",
    "notes/projects": "projects",
    "notes/tech-stack": "stack",
    "notes/hackathons": "hackathons",
    "notes/resume": "resume",
  };
  return map[key] || null;
}

export function Desktop() {
  const root = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"boot" | "lock" | "desk">("boot");
  const [wins, setWins] = useState<Win[]>([]);
  const [start, setStart] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);
  const [cal, setCal] = useState(false);
  const [action, setAction] = useState(false);
  const [volOpen, setVolOpen] = useState(false);
  const [volume, setVolume] = useState(68);
  const [night, setNight] = useState(false);
  const [peek, setPeek] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const [wifi, setWifi] = useState(true);
  const [airplane, setAirplane] = useState(false);
  const [saver, setSaver] = useState(false);
  const [netOpen, setNetOpen] = useState(false);
  const [batOpen, setBatOpen] = useState(false);
  const [power, setPower] = useState(false);
  const [taskView, setTaskView] = useState(false);
  const [snapHint, setSnapHint] = useState<Snap | null>(null);
  const [bootToken, setBootToken] = useState(0);
  const [bright, setBright] = useState(100);
  const [switcher, setSwitcher] = useState<{ ids: string[]; i: number } | null>(null);
  const [cover, setCover] = useState<null | "sleep" | "off">(null);
  const battery = 86;
  const shelved = useRef<string[] | null>(null);
  const openRef = useRef<(app: AppId, slug?: string) => void>(() => {});
  const winsRef = useRef<Win[]>([]);
  const switcherRef = useRef<{ ids: string[]; i: number } | null>(null);
  const brightRef = useRef(100);
  const peekTimer = useRef<number | null>(null);
  winsRef.current = wins;
  const [now, setNow] = useState(() => new Date());
  const zRef = useRef(10);
  const seq = useRef(0);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 800) return;
      setWins((list) => list.map((w) => (w.maximized ? w : { ...w, maximized: true, prev: w.prev ?? w.rect })));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useGSAP(
    () => {
      const skip =
        new URLSearchParams(window.location.search).has("skip") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        sessionStorage.getItem("pa-os-in") === "1";
      if (skip) {
        setPhase(sessionStorage.getItem("pa-os-in") === "1" ? "desk" : "lock");
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("desk");
        return;
      }
      gsap.delayedCall(1.5, () => setPhase("lock"));
    },
    { scope: root },
  );

  const enter = () => {
    sessionStorage.setItem("pa-os-in", "1");
    setPhase("desk");
  };

  useEffect(() => {
    setNight(sessionStorage.getItem("pa-night") === "1");
  }, []);

  const toggleNight = () => {
    setNight((v) => {
      const next = !v;
      sessionStorage.setItem("pa-night", next ? "1" : "0");
      return next;
    });
  };

  useEffect(() => {
    if (bootToken === 0) return;
    const t = window.setTimeout(() => setPhase("lock"), 1400);
    return () => window.clearTimeout(t);
  }, [bootToken]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "desk") return;
      const tag = (e.target as HTMLElement).tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if ((e.key === "Escape" && e.ctrlKey) || (e.key === "Meta" && !e.repeat && !typing)) {
        e.preventDefault();
        setStart((v) => !v);
        setSearchOpen(false);
        setAction(false);
        setTaskView(false);
      }
      if (e.key === "d" && (e.metaKey || (e.ctrlKey && e.altKey))) {
        e.preventDefault();
        showDesktop();
      }
      if (e.key === "e" && e.metaKey) {
        e.preventDefault();
        openRef.current("finder");
      }
      if (e.key === "a" && e.metaKey && !e.shiftKey && !typing) {
        e.preventDefault();
        setAction((v) => !v);
        setStart(false);
      }
      if (e.altKey && e.key === "F4") {
        e.preventDefault();
        setWins((list) => {
          const top = [...list].filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
          return top ? list.filter((w) => w.id !== top.id) : list;
        });
      }
      if (e.altKey && e.key === "Tab") {
        e.preventDefault();
        const ids = [...winsRef.current].sort((a, b) => b.z - a.z).map((w) => w.id);
        if (!ids.length) return;
        const cur = switcherRef.current;
        const step = e.shiftKey ? -1 : 1;
        const i = cur ? (cur.i + step + ids.length) % ids.length : Math.min(1, ids.length - 1);
        const next = { ids, i };
        switcherRef.current = next;
        setSwitcher(next);
      }
      if (e.metaKey && !typing && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        const top = [...winsRef.current].filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0];
        if (!top) return;
        if (e.key === "ArrowUp") {
          setWins((list) => list.map((w) => (w.id === top.id ? { ...w, maximized: true, prev: w.prev ?? w.rect } : w)));
        } else if (e.key === "ArrowDown") {
          setWins((list) => list.map((w) => {
            if (w.id !== top.id) return w;
            if (w.maximized && w.prev) return { ...w, maximized: false, rect: w.prev };
            return { ...w, minimized: true };
          }));
        } else snapTo(top.id, e.key === "ArrowLeft" ? "left" : "right");
      }
      if (e.key === "Escape") {
        setTaskView(false);
        setAction(false);
        setCal(false);
        setVolOpen(false);
        setNetOpen(false);
        setBatOpen(false);
        setPower(false);
        switcherRef.current = null;
        setSwitcher(null);
      }
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key !== "Alt" || !switcherRef.current) return;
      const picked = switcherRef.current;
      switcherRef.current = null;
      setSwitcher(null);
      focus(picked.ids[picked.i]);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onUp);
    };
  }, [phase]);

  const showDesktop = () => {
    setPeek(false);
    setWins((list) => {
      const openIds = list.filter((w) => !w.minimized).map((w) => w.id);
      if (openIds.length) {
        shelved.current = openIds;
        return list.map((w) => ({ ...w, minimized: true }));
      }
      const back = new Set(shelved.current ?? []);
      shelved.current = null;
      return list.map((w) => (back.has(w.id) ? { ...w, minimized: false } : w));
    });
  };

  const snapTo = (id: string, kind: Snap) => {
    setSnapHint(null);
    setWins((list) =>
      list.map((w) => {
        if (w.id !== id) return w;
        if (kind === "max") return { ...w, maximized: true, prev: w.prev ?? w.rect };
        const half = Math.round(window.innerWidth / 2);
        const h = window.innerHeight - 40;
        const rect = kind === "left"
          ? { x: 0, y: 0, w: half, h }
          : { x: half, y: 0, w: window.innerWidth - half, h };
        return { ...w, maximized: false, rect };
      }),
    );
  };

  const restart = () => {
    setWins([]);
    setStart(false);
    setPower(false);
    setAction(false);
    setPhase("boot");
    setBootToken((n) => n + 1);
  };

  const sleep = () => {
    setStart(false);
    setPower(false);
    setCover("sleep");
    window.setTimeout(() => {
      setCover(null);
      setPhase("lock");
    }, 700);
  };

  const shutDown = () => {
    setStart(false);
    setPower(false);
    setCover("off");
    window.setTimeout(() => {
      sessionStorage.removeItem("pa-os-in");
      setWins([]);
      setCover(null);
      setPhase("lock");
    }, 900);
  };

  const toggleSaver = () => {
    setSaver((on) => {
      if (!on) {
        setBright((b) => {
          brightRef.current = b;
          return Math.min(42, b);
        });
        return true;
      }
      setBright(brightRef.current);
      return false;
    });
  };

  const focus = (id: string) => {
    zRef.current += 1;
    const z = zRef.current;
    setWins((list) => list.map((w) => (w.id === id ? { ...w, z, minimized: false } : w)));
  };

  const open = useCallback((app: AppId, slug?: string) => {
    setStart(false);
    setSearchOpen(false);
    setQuery("");
    setMenu(null);
    const narrow = window.innerWidth < 800;
    setWins((list) => {
      const existing = list.find((w) => w.app === app && w.slug === slug);
      if (existing) {
        zRef.current += 1;
        return list.map((w) =>
          w.id === existing.id ? { ...w, minimized: false, z: zRef.current, maximized: narrow || w.maximized } : w,
        );
      }
      zRef.current += 1;
      seq.current += 1;
      const n = seq.current;
      const meta = apps.find((a) => a.id === app);
      const note = app === "notes" ? notes.find((item) => item.id === slug) : undefined;
      const title =
        app === "project"
          ? systems.find((s) => s.slug === slug)?.name || "Project"
          : note?.title || meta?.title || app;
      const rect = placeWindow();
      const win: Win = {
        id: `${app}-${slug || "main"}-${n}`,
        app,
        slug,
        title,
        rect,
        z: zRef.current,
        minimized: false,
        maximized: narrow,
      };
      return [...list, win];
    });
  }, []);
  openRef.current = open;

  const welcomed = useRef(false);
  useEffect(() => {
    if (phase !== "desk" || welcomed.current) return;
    welcomed.current = true;
    const section = noteFromHash(window.location.hash);
    if (section) open("notes", section);
    else if (sessionStorage.getItem("pa-os-welcomed") !== "1") {
      sessionStorage.setItem("pa-os-welcomed", "1");
      open("notes", "about");
    }
  }, [phase, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";
      if (e.key === "Escape") {
        setStart(false);
        setQuery("");
        setMenu(null);
      }
      if ((e.key === "Enter" || e.key === " ") && phase === "lock") {
        e.preventDefault();
        enter();
      }
      if (typing) return;
      if (e.key === "Meta" || (e.ctrlKey && e.key.toLowerCase() === "k") || e.key === " ") {
        if (e.key === " ") return;
      }
      if (e.key === "Meta" || e.key === "OS") return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setStart(false);
        setSearchOpen(true);
        const el = document.getElementById("os-search") as HTMLInputElement | null;
        el?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase]);

  const close = (id: string) => setWins((list) => list.filter((w) => w.id !== id));
  const patch = (id: string, partial: Partial<Win>) =>
    setWins((list) => list.map((w) => (w.id === id ? { ...w, ...partial } : w)));

  const toggleMax = (w: Win) => {
    if (w.maximized && w.prev) patch(w.id, { maximized: false, rect: w.prev });
    else patch(w.id, { maximized: true, prev: w.rect });
  };

  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    const appHits = apps
      .filter((a) => a.id !== "project")
      .filter((a) => !q || a.title.toLowerCase().includes(q) || a.blurb.toLowerCase().includes(q))
      .map((a) => ({ id: a.id, label: a.title, hint: a.blurb, run: () => open(a.id) }));
    const proj = systems
      .filter((s) => !q || s.name.toLowerCase().includes(q) || s.summary.toLowerCase().includes(q))
      .map((s) => ({ id: s.slug, label: s.name, hint: "Project", run: () => open("project", s.slug) }));
    return [...appHits, ...proj].slice(0, 8);
  }, [query, open]);

  const onTerm = (cmd: string) => {
    const c = cmd.toLowerCase();
    if (!c.startsWith("open ")) return null;
    const name = c.slice(5).trim();
    const alias: Record<string, { app: AppId; slug?: string }> = {
      about: { app: "notes", slug: "about" },
      experience: { app: "notes", slug: "experience" },
      projects: { app: "notes", slug: "projects" },
      hackathons: { app: "notes", slug: "hackathons" },
      skills: { app: "notes", slug: "stack" },
      stack: { app: "notes", slug: "stack" },
      contact: { app: "notes", slug: "contact" },
      mail: { app: "messages" },
      git: { app: "github" },
      prs: { app: "github" },
      certs: { app: "linkedin" },
    };
    if (alias[name]) {
      open(alias[name].app, alias[name].slug);
      return `opened ${alias[name].slug || alias[name].app}`;
    }
    const note = notes.find((n) => n.id === name || n.title.toLowerCase() === name);
    if (note) {
      open("notes", note.id);
      return `opened ${note.title}`;
    }
    const app = apps.find((a) => a.id === name || a.title.toLowerCase() === name);
    if (app) {
      open(app.id);
      return `opened ${app.title}`;
    }
    const sys = systems.find((s) => s.slug === name || s.name.toLowerCase() === name);
    if (sys) {
      open("project", sys.slug);
      return `opened ${sys.name}`;
    }
    return `No app named ${name}.`;
  };

  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const date = now.toLocaleDateString("en-US", { month: "numeric", day: "numeric", year: "numeric" });
  const lockDate = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const frontId = wins.filter((w) => !w.minimized).sort((a, b) => b.z - a.z)[0]?.id ?? null;

  const render = (w: Win) => {
    if (w.app === "notes") {
      return (
        <NotesApp
          initial={w.slug}
          onOpenProject={(slug) => open("project", slug)}
          onOpenResume={() => open("resume")}
        />
      );
    }
    if (w.app === "finder") {
      return <FinderApp onOpenNote={(id) => open("notes", id)} onOpen={(app) => open(app)} />;
    }
    if (w.app === "project" && w.slug) return <ProjectApp slug={w.slug} />;
    if (w.app === "github") return <GitHubApp />;
    if (w.app === "linkedin") return <LinkedInApp />;
    if (w.app === "resume") return <ResumeApp />;
    if (w.app === "photos") return <PhotosApp />;
    if (w.app === "messages") return <MessagesApp />;
    if (w.app === "terminal") return <TerminalApp onCommand={onTerm} />;
    return null;
  };

  return (
    <div
      className={["os", night ? "night" : "", peek ? "peek" : "", saver ? "saver" : ""].filter(Boolean).join(" ")}
      id="content"
      ref={root}
      onPointerDown={(e) => {
        setMenu(null);
        const t = e.target as HTMLElement;
        if (t.classList.contains("os") || t.classList.contains("wallpaper")) setSelected(null);
        if (!t.closest(".search-flyout, .tb-search")) setSearchOpen(false);
        if (!t.closest(".cal-fly, .clock-btn")) setCal(false);
        if (!t.closest(".ac-fly, .ac-btn")) setAction(false);
        if (!t.closest(".vol-fly, .vol-btn")) setVolOpen(false);
        if (!t.closest(".net-fly, .net-btn")) setNetOpen(false);
        if (!t.closest(".bat-fly, .bat-btn")) setBatOpen(false);
        if (!t.closest(".power-menu, .power-btn")) setPower(false);
      }}
      onContextMenu={(e) => {
        if ((e.target as HTMLElement).closest(".win, .taskbar, .start-menu")) return;
        e.preventDefault();
        setMenu({
          x: Math.max(0, Math.min(e.clientX, window.innerWidth - 230)),
          y: Math.max(0, Math.min(e.clientY, window.innerHeight - 130)),
        });
        setSelected(null);
      }}
    >
      <div className="wallpaper" aria-hidden />
      {snapHint ? <div className={`snap-preview ${snapHint}`} /> : null}

      {phase === "boot" ? (
        <div className="boot" role="status">
          <div>
            <div className="boot-logo" aria-hidden><i /><i /><i /><i /></div>
            <div className="dots" aria-hidden><b /><b /><b /><b /><b /></div>
          </div>
        </div>
      ) : null}

      {phase === "lock" ? (
        <div className="lock">
          <div className="lock-clock">
            <strong>{time}</strong>
            <span>{lockDate}</span>
          </div>
          <div className="lock-card">
            <img src="/pics/passportsize.png" alt="" />
            <h1>{person.name}</h1>
            <button className="lock-go" type="button" onClick={enter}>
              Sign in
            </button>
          </div>
        </div>
      ) : null}

      {phase === "desk" ? (
        <>
          <div className="desktop-icons">
            {desktopApps.map((a) => (
              <button
                key={a.id}
                type="button"
                className={selected === a.id ? "d-icon sel" : "d-icon"}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(a.id);
                }}
                onDoubleClick={() => open(a.id)}
              >
                <WinIcon id={a.id} />
                <span>{a.title}</span>
              </button>
            ))}
          </div>

          {wins
            .filter((w) => !w.minimized)
            .map((w) => (
              <WindowFrame
                key={w.id}
                title={w.title}
                rect={w.rect}
                z={w.z}
                maximized={w.maximized}
                onFocus={() => focus(w.id)}
                onChange={(rect) => patch(w.id, { rect })}
                onClose={() => close(w.id)}
                onMin={() => patch(w.id, { minimized: true })}
                onMax={() => toggleMax(w)}
                onUnmax={(rect) => patch(w.id, { maximized: false, rect })}
                onSnap={(kind) => snapTo(w.id, kind)}
                onSnapHint={setSnapHint}
                active={w.z === Math.max(...wins.filter((item) => !item.minimized).map((item) => item.z))}
                flush={flushApps.has(w.app)}
              >
                {render(w)}
              </WindowFrame>
            ))}

          {menu ? (
            <div className="ctx" style={{ left: menu.x, top: menu.y }} onPointerDown={(e) => e.stopPropagation()}>
              <button type="button" onClick={() => setMenu(null)}>Refresh</button>
              <div className="ctx-sep" />
              <button
                type="button"
                onClick={() => {
                  toggleNight();
                  setMenu(null);
                }}
              >
                {night ? "✓  Night light" : "Night light"}
              </button>
              <div className="ctx-sep" />
              <button
                type="button"
                onClick={() => {
                  sessionStorage.removeItem("pa-os-in");
                  setPhase("lock");
                  setMenu(null);
                }}
              >
                Lock
              </button>
            </div>
          ) : null}

          {start ? (
            <div className="start-menu" onPointerDown={(e) => e.stopPropagation()}>
              <div className="start-rail">
                <button
                  type="button"
                  aria-label="Lock"
                  onClick={() => {
                    sessionStorage.removeItem("pa-os-in");
                    setPhase("lock");
                    setStart(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                    <rect x="3" y="7" width="10" height="7" fill="#fff" />
                    <path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#fff" strokeWidth="1.4" />
                  </svg>
                </button>
                <button type="button" aria-label="Account" onClick={() => open("notes", "about")}>
                  <img src="/pics/passportsize.png" alt="" />
                </button>
                <button
                  type="button"
                  className="power-btn"
                  aria-label="Power"
                  aria-expanded={power}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPower((v) => !v);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                    <path d="M8 2v5" stroke="#fff" strokeWidth="1.4" />
                    <path d="M5 3.4A5 5 0 1 0 11 3.4" fill="none" stroke="#fff" strokeWidth="1.4" />
                  </svg>
                </button>
              </div>
              <div className="start-main">
                <h2>Pinned</h2>
                <div className="start-grid">
                  {apps.filter((a) => a.id !== "project").map((a) => (
                    <button key={a.id} type="button" onClick={() => open(a.id)}>
                      <WinIcon id={a.id} size={32} />
                      {a.title}
                    </button>
                  ))}
                </div>
                <div className="rec">
                  {systems.slice(0, 4).map((s) => (
                    <button key={s.slug} type="button" onClick={() => open("project", s.slug)}>
                      <span>{s.name}</span>
                      <em>{s.kind}</em>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {searchOpen ? (
            <div className="search-flyout" onPointerDown={(e) => e.stopPropagation()}>
              <p className="search-label">{query.trim() ? "Best match" : "Top apps"}</p>
              {hits.length ? hits.map((h) => (
                <button key={h.id + h.label} type="button" className="search-hit" onClick={h.run}>
                  <WinIcon id={apps.some((a) => a.id === h.id) ? h.id : "notes"} size={24} />
                  <span>
                    <strong>{h.label}</strong>
                    <small>{h.hint}</small>
                  </span>
                </button>
              )) : <p className="search-label">No results</p>}
            </div>
          ) : null}

          <footer className="taskbar">
            <button
              type="button"
              className={start ? "start-btn on" : "start-btn"}
              aria-label="Start"
              aria-expanded={start}
              onClick={(e) => {
                e.stopPropagation();
                setStart((v) => !v);
                setSearchOpen(false);
              }}
            >
              <span className="logo" aria-hidden><i /><i /><i /><i /></span>
            </button>
            <input
              id="os-search"
              className="tb-search"
              placeholder="Type here to search"
              aria-label="Type here to search"
              aria-expanded={searchOpen}
              value={query}
              onFocus={() => {
                setSearchOpen(true);
                setStart(false);
              }}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
                setStart(false);
              }}
            />
            <button
              type="button"
              className={taskView ? "tb-btn on" : "tb-btn"}
              aria-label="Task view"
              onClick={() => {
                setTaskView((v) => !v);
                setStart(false);
                setSearchOpen(false);
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                <rect x="1" y="3" width="9" height="7" fill="none" stroke="#fff" strokeWidth="1.2" />
                <rect x="6" y="6" width="9" height="7" fill="none" stroke="#fff" strokeWidth="1.2" />
              </svg>
            </button>
            <div className="pins">
              {apps.filter((a) => a.pinned).map((a) => {
                const openWin = wins.find((w) => w.app === a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    className={["tb-btn", openWin ? "run" : "", openWin && openWin.id === frontId ? "front" : ""].filter(Boolean).join(" ")}
                    aria-label={a.title}
                    title={a.title}
                    onClick={() => {
                      if (!openWin) open(a.id);
                      else if (openWin.minimized || openWin.id !== frontId) focus(openWin.id);
                      else patch(openWin.id, { minimized: true });
                    }}
                    onMouseEnter={() => setTip(a.id)}
                    onMouseLeave={() => setTip((id) => (id === a.id ? null : id))}
                  >
                    <WinIcon id={a.id} size={24} />
                    {tip === a.id ? (
                      <span className="tb-tip">
                        <WinIcon id={a.id} size={20} />
                        <span>{openWin ? openWin.title : a.title}</span>
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
            <div className="tray">
              <div className="tray-slot">
                <button
                  type="button"
                  className={netOpen ? "tray-btn net-btn on" : "tray-btn net-btn"}
                  aria-label={wifi && !airplane ? "Network, connected" : "Network, off"}
                  onClick={(e) => {
                    e.stopPropagation();
                    setNetOpen((v) => !v);
                    setVolOpen(false);
                    setBatOpen(false);
                    setCal(false);
                    setAction(false);
                    setStart(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                    {airplane ? (
                      <path d="M14.4 6.2H9.2L6.3 2.2h-1.1L6.6 6.2H2.7L1.6 4.6H.6L1.5 8 .6 11.4h1l1.1-1.6h3.9L5.2 13.8h1.1l2.9-4h5.2V6.2z" fill="#fff" />
                    ) : (
                      <>
                        <path d={wifi ? "M2 7.2C4.2 5 6 4 8 4s3.8 1 6 3.2M4.2 9.2C5.4 8 6.6 7.4 8 7.4s2.6.6 3.8 1.8M6.4 11.2c.5-.5 1-.8 1.6-.8s1.1.3 1.6.8" : "M3 3l10 10"} fill="none" stroke="#fff" strokeWidth="1.3" />
                        <circle cx="8" cy="13" r="1" fill="#fff" />
                      </>
                    )}
                  </svg>
                </button>
                {netOpen ? (
                  <div className="net-fly" onPointerDown={(e) => e.stopPropagation()}>
                    <strong>{airplane ? "Airplane mode" : wifi ? "Wi-Fi" : "Wi-Fi off"}</strong>
                    <p>{airplane ? "Wireless is off." : wifi ? "Connected" : "Not connected"}</p>
                    <button type="button" onClick={() => { setAirplane(false); setWifi((v) => !v); }}>
                      {wifi && !airplane ? "Disconnect" : "Connect"}
                    </button>
                  </div>
                ) : null}
              </div>
              <div className="tray-slot">
                <button
                  type="button"
                  className={volOpen ? "tray-btn vol-btn on" : "tray-btn vol-btn"}
                  aria-label="Volume"
                  onClick={(e) => {
                    e.stopPropagation();
                    setVolOpen((v) => !v);
                    setNetOpen(false);
                    setBatOpen(false);
                    setCal(false);
                    setAction(false);
                    setStart(false);
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                    <path d="M2 6h2.5L8 3v10L4.5 10H2V6z" fill="#fff" />
                    {volume > 0 ? <path d="M10 5.5a3.5 3.5 0 0 1 0 5" fill="none" stroke="#fff" strokeWidth="1.3" /> : null}
                    {volume > 40 ? <path d="M11.6 4a5.5 5.5 0 0 1 0 8" fill="none" stroke="#fff" strokeWidth="1.3" /> : null}
                  </svg>
                </button>
                {volOpen ? (
                  <div className="vol-fly" onPointerDown={(e) => e.stopPropagation()}>
                    <input
                      aria-label="Volume"
                      type="range"
                      min={0}
                      max={100}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                    />
                  </div>
                ) : null}
              </div>
              <div className="tray-slot">
                <button
                  type="button"
                  className={batOpen ? "tray-btn bat-btn on" : "tray-btn bat-btn"}
                  aria-label={`Battery ${battery} percent`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setBatOpen((v) => !v);
                    setVolOpen(false);
                    setNetOpen(false);
                    setCal(false);
                    setAction(false);
                  }}
                >
                  <svg width="20" height="12" viewBox="0 0 20 12" aria-hidden>
                    <rect x="0.6" y="0.6" width="16" height="10.8" rx="1" fill="none" stroke="#fff" />
                    <rect x="17.2" y="3.5" width="2" height="5" fill="#fff" />
                    <rect x="2" y="2" width={Math.max(1.5, (12.5 * battery) / 100)} height="8" fill={saver ? "#ffb900" : "#fff"} />
                    <path d="M8.3 2.8 6.7 6h2L7.5 9.4 10.7 5.3H8.7Z" fill="#1a1a1a" />
                  </svg>
                </button>
                {batOpen ? (
                  <div className="bat-fly" onPointerDown={(e) => e.stopPropagation()}>
                    <strong>{battery}%</strong>
                    <p>{saver ? "Battery saver on" : "Plugged in, charging"}</p>
                  </div>
                ) : null}
              </div>
              <button
                type="button"
                className={cal ? "clock-btn on" : "clock-btn"}
                aria-label="Date and time"
                aria-expanded={cal}
                onClick={(e) => {
                  e.stopPropagation();
                  setCal((v) => !v);
                  setAction(false);
                  setVolOpen(false);
                  setStart(false);
                }}
              >
                {time}
                <small>{date}</small>
              </button>
              <button
                type="button"
                className={action ? "tray-btn ac-btn on" : "tray-btn ac-btn"}
                aria-label="Action center"
                aria-expanded={action}
                onClick={(e) => {
                  e.stopPropagation();
                  setAction((v) => !v);
                  setCal(false);
                  setVolOpen(false);
                  setNetOpen(false);
                  setBatOpen(false);
                  setStart(false);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                  <path d="M2 3.5h12v8H8.5L5 14v-2.5H2v-8z" fill="none" stroke="#fff" strokeWidth="1.3" />
                </svg>
              </button>
            </div>
            <button
              type="button"
              className="show-desk"
              aria-label="Show desktop"
              onMouseEnter={() => {
                if (peekTimer.current) window.clearTimeout(peekTimer.current);
                peekTimer.current = window.setTimeout(() => setPeek(true), 450);
              }}
              onMouseLeave={() => {
                if (peekTimer.current) window.clearTimeout(peekTimer.current);
                setPeek(false);
              }}
              onClick={showDesktop}
            />
          </footer>
          {cal ? <Calendar now={now} /> : null}
          {action ? (
            <div className="ac-fly" onPointerDown={(e) => e.stopPropagation()}>
              <div className="ac-empty">No new notifications</div>
              <div className="ac-quick">
                <button type="button" className={wifi && !airplane ? "on" : ""} onClick={() => { setAirplane(false); setWifi((v) => !v); }}>
                  <span className="qa-ico">
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                      <path d="M2 7.2C4.2 5 6 4 8 4s3.8 1 6 3.2M4.2 9.2C5.4 8 6.6 7.4 8 7.4s2.6.6 3.8 1.8M6.4 11.2c.5-.5 1-.8 1.6-.8s1.1.3 1.6.8" fill="none" stroke="#fff" strokeWidth="1.3" />
                      <circle cx="8" cy="13" r="1" fill="#fff" />
                    </svg>
                  </span>
                  Wi-Fi
                </button>
                <button type="button" className={night ? "on" : ""} onClick={toggleNight}>
                  <span className="qa-ico">
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                      <circle cx="8" cy="8" r="2.3" fill="#fff" />
                      <path d="M8 1.6v1.8M8 12.6v1.8M1.6 8h1.8M12.6 8h1.8M3.4 3.4l1.3 1.3M11.3 11.3l1.3 1.3M3.4 12.6l1.3-1.3M11.3 4.7l1.3-1.3" stroke="#fff" />
                    </svg>
                  </span>
                  Night light
                </button>
                <button type="button" className={saver ? "on" : ""} onClick={toggleSaver}>
                  <span className="qa-ico">
                    <svg width="18" height="12" viewBox="0 0 20 12" aria-hidden>
                      <rect x="0.6" y="0.6" width="16" height="10.8" fill="none" stroke="#fff" />
                      <rect x="17.2" y="3.5" width="2" height="5" fill="#fff" />
                      <rect x="2" y="2" width="8" height="8" fill="#fff" />
                    </svg>
                  </span>
                  Battery saver
                </button>
                <button type="button" className={airplane ? "on" : ""} onClick={() => setAirplane((v) => { const next = !v; if (next) setWifi(false); else setWifi(true); return next; })}>
                  <span className="qa-ico">
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                      <path d="M14.4 6.2H9.2L6.3 2.2h-1.1L6.6 6.2H2.7L1.6 4.6H.6L1.5 8 .6 11.4h1l1.1-1.6h3.9L5.2 13.8h1.1l2.9-4h5.2V6.2z" fill="#fff" />
                    </svg>
                  </span>
                  Airplane
                </button>
              </div>
              <label className="ac-bright">
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                  <circle cx="8" cy="8" r="2.2" fill="#fff" />
                  <path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.2 3.2l1.4 1.4M11.4 11.4l1.4 1.4M3.2 12.8l1.4-1.4M11.4 4.6l1.4-1.4" stroke="#fff" />
                </svg>
                <input
                  aria-label="Brightness"
                  type="range"
                  min={8}
                  max={100}
                  value={bright}
                  onChange={(e) => {
                    const n = Number(e.target.value);
                    setBright(n);
                    if (!saver) brightRef.current = n;
                  }}
                />
              </label>
            </div>
          ) : null}
          {power ? (
            <div className="power-menu" onPointerDown={(e) => e.stopPropagation()}>
              <button type="button" onClick={sleep}>Sleep</button>
              <button type="button" onClick={shutDown}>Shut down</button>
              <button type="button" onClick={restart}>Restart</button>
            </div>
          ) : null}
          {taskView ? (
            <div className="task-view" onClick={() => setTaskView(false)}>
              {wins.length === 0 ? <p>No open windows</p> : wins.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    focus(w.id);
                    setTaskView(false);
                  }}
                >
                  <WinIcon id={w.app} size={36} />
                  <span>{w.title}</span>
                </button>
              ))}
            </div>
          ) : null}
          {switcher ? (
            <div className="alt-tab">
              {switcher.ids.map((id, i) => {
                const w = wins.find((item) => item.id === id);
                if (!w) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    className={i === switcher.i ? "sel" : ""}
                    onClick={() => {
                      switcherRef.current = null;
                      setSwitcher(null);
                      focus(id);
                    }}
                  >
                    <WinIcon id={w.app} size={36} />
                    <span>{w.title}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </>
      ) : null}
      <div className="night-shade" aria-hidden />
      <div className="backlight" style={{ opacity: ((100 - bright) / 100) * 0.85 }} aria-hidden />
      {cover ? <div className="power-cover">{cover === "off" ? "Shutting down" : null}</div> : null}
    </div>
  );
}
