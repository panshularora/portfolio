"use client";

import { certificates, extraProjects, hackathons, notes, photos, type AppId, type NoteId } from "@/lib/desktop";
import { archive, person, proof, skills, systems, timeline } from "@/lib/content";
import { readUtm } from "@/lib/utm";
import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { WinIcon } from "@/components/os/WinIcon";

const noteIds = new Set<string>(notes.map((n) => n.id));

export function NotesApp({
  initial,
  onOpenProject,
  onOpenResume,
}: {
  initial?: string;
  onOpenProject: (slug: string) => void;
  onOpenResume: () => void;
}) {
  const start = initial && noteIds.has(initial) ? (initial as NoteId) : "about";
  const [id, setId] = useState<NoteId>(start);

  useEffect(() => {
    if (initial && noteIds.has(initial)) setId(initial as NoteId);
  }, [initial]);

  return (
    <div className="notes-app">
      <nav className="notes-side" aria-label="Notes">
        {notes.map((n) => (
          <button key={n.id} type="button" className={id === n.id ? "on" : ""} onClick={() => setId(n.id)}>
            {n.title}
          </button>
        ))}
      </nav>
      <article className="notes-main">
        {id === "about" ? <AboutNote /> : null}
        {id === "experience" ? <ExperienceNote /> : null}
        {id === "projects" ? <ProjectsNote onOpen={onOpenProject} /> : null}
        {id === "oss" ? <OssNote /> : null}
        {id === "hackathons" ? <HackNote /> : null}
        {id === "stack" ? <StackNote /> : null}
        {id === "resume" ? <ResumeNote onOpen={onOpenResume} /> : null}
        {id === "contact" ? <ContactNote /> : null}
      </article>
    </div>
  );
}

function AboutNote() {
  return (
    <>
      <img className="about-photo" src="/pics/passportsize.png" alt="Panshul Arora" />
      <p className="meta">{person.location}</p>
      <h2>{person.name}</h2>
      <p className="lede">{person.role}</p>
      <p>
        {person.year} {person.degree} at {person.school}, {person.years}. CGPA {person.cgpa}. I build
        LLM pipelines that keep their citations, agents you can inspect, and the tests around them.
      </p>
      <p>{person.availability}</p>
      <div className="links">
        <a href={person.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={person.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={`mailto:${person.email}`}>{person.email}</a>
      </div>
    </>
  );
}

function ExperienceNote() {
  const roles = timeline.filter((t) => t.id !== "srm");
  const school = timeline.find((t) => t.id === "srm");
  return (
    <>
      <h2>Experience</h2>
      <p className="lede">Two internships, the FAST club lead role, and the degree they sit on.</p>
      <div className="card-list">
        {roles.map((t) => (
          <article className="row-card" key={t.id}>
            <p className="meta">{t.when}{t.current ? " · now" : ""}</p>
            <h3>{t.title}</h3>
            <p>{t.org} · {t.place}</p>
            <ul>{t.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
            <div className="tags">{t.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
      {school ? (
        <>
          <h3>Education</h3>
          <article className="row-card">
            <p className="meta">{school.when} · {school.place}</p>
            <h3>{school.title}</h3>
            <p>{school.org}</p>
            <ul>{school.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </article>
        </>
      ) : null}
    </>
  );
}

function ProjectsNote({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <>
      <h2>Projects</h2>
      <p className="lede">Featured systems first. The archive is the rest of the public repos and demos.</p>
      <div className="card-list">
        {systems.map((s) => (
          <article className="row-card" key={s.slug}>
            <p className="meta">{s.year} · {s.kind}</p>
            <h3>{s.name}</h3>
            <p>{s.outcome}</p>
            <p>{s.summary}</p>
            <div className="tags">{s.stack.slice(0, 6).map((t) => <span key={t}>{t}</span>)}</div>
            <div className="links">
              <button type="button" className="win-action" onClick={() => onOpen(s.slug)}>Open dossier</button>
              {s.repo ? <a href={s.repo} target="_blank" rel="noreferrer">Repo</a> : null}
              {s.live ? <a href={s.live} target="_blank" rel="noreferrer">Live</a> : null}
              <Link href={`/systems/${s.slug}`}>Full page</Link>
            </div>
          </article>
        ))}
        {extraProjects.map((s) => (
          <article className="row-card" key={s.name}>
            <p className="meta">{s.year} · {s.kind}</p>
            <h3>{s.name}</h3>
            <p>{s.summary}</p>
            <div className="tags">{s.stack.map((t) => <span key={t}>{t}</span>)}</div>
            {s.href ? <div className="links"><a href={s.href} target="_blank" rel="noreferrer">Repo</a></div> : null}
          </article>
        ))}
        {archive.map((s) => (
          <article className="row-card" key={s.name}>
            <p className="meta">{s.year} · {s.kind}</p>
            <h3>{s.name}</h3>
            <p>{s.stack}</p>
            {s.href ? <div className="links"><a href={s.href} target="_blank" rel="noreferrer">Open</a></div> : null}
          </article>
        ))}
      </div>
    </>
  );
}

function OssNote() {
  return (
    <>
      <h2>Open Source</h2>
      <p className="lede">
        External reviews and fixes on {person.githubHandle}. Own-repo merges stay off this list.
        Hugging Face transformers #48412 and two OpenVerifiableLLM patches are merged.
      </p>
      <div className="card-list">
        {proof.map((p) => (
          <article className="row-card" key={p.href + p.title}>
            <p className="meta">{p.state} · {p.repo}</p>
            <h3><a href={p.href} target="_blank" rel="noreferrer">{p.title}</a></h3>
            <p>{p.note}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function HackNote() {
  return (
    <>
      <h2>Hackathons & Wins</h2>
      <div className="card-list">
        {hackathons.map((h) => (
          <article className="row-card" key={h.name}>
            <p className="meta">{h.year} · {h.result}</p>
            <h3>{h.name}</h3>
            <p>{h.project}</p>
            <p>{h.detail}</p>
            {h.href ? (
              <div className="links">
                <a href={h.href} target="_blank" rel="noreferrer">Repo</a>
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </>
  );
}

function StackNote() {
  return (
    <>
      <h2>Tech Stack</h2>
      <p className="lede">What I actually reach for. Grouped the way I use it, not as a logo wall.</p>
      {skills.map((g, i) => (
        <section className="stack-block" key={g.group}>
          <p className="stack-num">{String(i + 1).padStart(2, "0")}</p>
          <h3>{g.group}</h3>
          <div className="tags">{g.items.map((item) => <span key={item}>{item}</span>)}</div>
        </section>
      ))}
    </>
  );
}

function ResumeNote({ onOpen }: { onOpen: () => void }) {
  return (
    <>
      <h2>Resume</h2>
      <p className="lede">One page. The degree, both internships, the systems, and the licenses.</p>
      <div className="links">
        <button type="button" className="win-action" onClick={onOpen}>Open PDF</button>
        <a href="/resume" target="_blank" rel="noreferrer">New tab</a>
      </div>
    </>
  );
}

function ContactNote() {
  return (
    <>
      <h2>Hit Me Up</h2>
      <p className="lede">
        Internships and research first. I usually reply within a few days.
        Direct: <a href={`mailto:${person.email}`}>{person.email}</a>
      </p>
      <MessageForm />
    </>
  );
}

export function FinderApp({
  onOpenNote,
  onOpen,
}: {
  onOpenNote: (id: NoteId) => void;
  onOpen: (app: AppId) => void;
}) {
  const files: { name: string; kind: string; icon: string; run: () => void }[] = [
    ...notes.map((n) => ({ name: n.title, kind: "Note", icon: "notes", run: () => onOpenNote(n.id) })),
    { name: "Photos", kind: "Pictures", icon: "photos", run: () => onOpen("photos") },
    { name: "Resume", kind: "PDF", icon: "resume", run: () => onOpen("resume") },
    { name: "GitHub", kind: "Shortcut", icon: "github", run: () => onOpen("github") },
    { name: "LinkedIn", kind: "Shortcut", icon: "linkedin", run: () => onOpen("linkedin") },
    { name: "Messages", kind: "Shortcut", icon: "messages", run: () => onOpen("messages") },
    { name: "Terminal", kind: "Shortcut", icon: "terminal", run: () => onOpen("terminal") },
  ];

  return (
    <div className="finder-app">
      <div className="finder-bar">This PC &gt; Documents</div>
      <div className="finder-head" aria-hidden>
        <span>Name</span>
        <span>Type</span>
      </div>
      <div className="finder-table">
        {files.map((f) => (
          <button key={f.name} type="button" className="finder-row" onDoubleClick={f.run} onClick={f.run}>
            <span className="finder-name"><WinIcon id={f.icon} size={20} />{f.name}</span>
            <span>{f.kind}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProjectApp({ slug }: { slug: string }) {
  const s = systems.find((x) => x.slug === slug);
  if (!s) return <p>That project is not on this machine.</p>;
  return (
    <>
      <p className="meta">{s.year} · {s.kind}</p>
      <h2>{s.name}</h2>
      <p>{s.outcome}</p>
      <p>{s.summary}</p>
      <h3>Path</h3>
      <div className="card-list">
        {s.stages.map((st) => (
          <div className="row-card" key={st.id}>
            <p className="meta">{st.label}</p>
            <p>{st.detail}</p>
          </div>
        ))}
      </div>
      <h3>Measured</h3>
      <ul>{s.measured.map((m) => <li key={m}>{m}</li>)}</ul>
      <h3>What broke</h3>
      <ul>{s.failures.map((m) => <li key={m}>{m}</li>)}</ul>
      <p>{s.redo}</p>
      <div className="links">
        {s.repo ? <a href={s.repo} target="_blank" rel="noreferrer">Repo</a> : null}
        {s.live ? <a href={s.live} target="_blank" rel="noreferrer">Live</a> : null}
        <Link href={`/systems/${s.slug}`}>Standalone page</Link>
      </div>
    </>
  );
}

export function GitHubApp() {
  const repos = [
    ...systems.filter((s) => s.repo).map((s) => ({ name: s.name, href: s.repo as string, note: s.outcome })),
    ...extraProjects.filter((s) => s.href).map((s) => ({ name: s.name, href: s.href as string, note: s.summary })),
    ...archive.filter((s) => s.href?.includes("github.com")).map((s) => ({ name: s.name, href: s.href as string, note: s.stack })),
  ];
  return (
    <>
      <h2>GitHub</h2>
      <p className="lede">
        <a href={person.github} target="_blank" rel="noreferrer">{person.githubHandle}</a>
        . Repos I ship, then pull requests on other people’s code.
      </p>
      <h3>Repositories</h3>
      <div className="card-list">
        {repos.map((r) => (
          <article className="row-card" key={r.href}>
            <h3><a href={r.href} target="_blank" rel="noreferrer">{r.name}</a></h3>
            <p>{r.note}</p>
          </article>
        ))}
      </div>
      <h3>Pull requests</h3>
      <div className="card-list">
        {proof.map((p) => (
          <article className="row-card" key={p.href}>
            <p className="meta">{p.state} · {p.repo}</p>
            <h3><a href={p.href} target="_blank" rel="noreferrer">{p.title}</a></h3>
            <p>{p.note}</p>
          </article>
        ))}
      </div>
    </>
  );
}

export function LinkedInApp() {
  const roles = timeline.filter((t) => t.id !== "srm");
  const school = timeline.find((t) => t.id === "srm");
  return (
    <>
      <img className="about-photo" src="/pics/passportsize.png" alt="" />
      <p className="meta">{person.location}</p>
      <h2>{person.name}</h2>
      <p className="lede">{person.role}</p>
      <p>
        {person.school} · {person.degree} · CGPA {person.cgpa}
      </p>
      <div className="links">
        <a href={person.linkedin} target="_blank" rel="noreferrer">Open LinkedIn profile</a>
      </div>
      <h3>Experience</h3>
      <div className="card-list">
        {roles.map((t) => (
          <article className="row-card" key={t.id}>
            <p className="meta">{t.when}{t.current ? " · now" : ""}</p>
            <h3>{t.title}</h3>
            <p>{t.org} · {t.place}</p>
            <ul>{t.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
          </article>
        ))}
      </div>
      {school ? (
        <>
          <h3>Education</h3>
          <article className="row-card">
            <p className="meta">{school.when}</p>
            <h3>{school.title}</h3>
            <p>{school.org} · {school.place}</p>
          </article>
        </>
      ) : null}
      <h3>Licenses</h3>
      <div className="card-list">
        {certificates.map((c) => (
          <article className="row-card" key={c.name}>
            <h3>{c.name}</h3>
            <p>{c.issuer}</p>
            <p className="meta">{c.when}</p>
          </article>
        ))}
      </div>
    </>
  );
}

export function PhotosApp() {
  return (
    <div className="pad-note">
      <h2>Photos</h2>
      <p className="lede">From the pics folder.</p>
      <div className="photo-grid">
        {photos.map((p) => (
          <figure key={p.src}>
            <img src={p.src} alt={p.name} style={p.name.startsWith("Passport") ? { objectPosition: "center 18%" } : undefined} />
            <figcaption>{p.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function ResumeApp() {
  return (
    <iframe className="resume-frame" title="Panshul Arora resume" src="/resume" />
  );
}

function MessageForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [sending, setSending] = useState(false);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes("@") || body.trim().length < 8) {
      setError("Name, a real email, and at least 8 characters.");
      setOk("");
      return;
    }
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, body, utm: readUtm() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "fail");
      setOk(`Saved. I will reply at ${email}.`);
      setName("");
      setEmail("");
      setBody("");
    } catch {
      setError("The note did not save. Email still works.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="mail-form" onSubmit={send}>
      <input aria-label="Your name" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input aria-label="Your email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <textarea aria-label="Message" placeholder="What should we work on?" rows={5} value={body} onChange={(e) => setBody(e.target.value)} />
      <button type="submit" disabled={sending}>{sending ? "Sending" : "Send"}</button>
      {error ? <p className="err">{error}</p> : null}
      {ok ? <p className="ok">{ok}</p> : null}
    </form>
  );
}

export function MessagesApp() {
  return (
    <>
      <h2>Messages</h2>
      <p className="lede">
        Write to Panshul. Direct: <a href={`mailto:${person.email}`}>{person.email}</a>
      </p>
      <MessageForm />
    </>
  );
}

export function TerminalApp({ onCommand }: { onCommand: (cmd: string) => string | null }) {
  const [lines, setLines] = useState<string[]>([
    "PA Workstation  [Version 10.0]",
    "Type help. Try: whoami, projects, prs, hackathons, contact, open notes",
  ]);
  const [value, setValue] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const scroller = end.current?.closest(".term");
    if (scroller) scroller.scrollTop = scroller.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    if (cmd === "clear") {
      setLines([]);
      return;
    }
    const extra = onCommand(cmd);
    const reply = extra ?? answer(cmd) ?? "ok";
    setLines((l) => [...l, `> ${cmd}`, reply]);
  };

  return (
    <div className="term">
      {lines.map((line, i) => <p key={i}>{line}</p>)}
      <form
        className="term-row"
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
          setValue("");
        }}
      >
        <span>&gt;</span>
        <input
          className="term-in"
          aria-label="Terminal command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoFocus
        />
      </form>
      <div ref={end} />
    </div>
  );
}

function answer(cmd: string) {
  const c = cmd.toLowerCase();
  if (c === "help") return "whoami, projects, prs, hackathons, certs, contact, open <app>, clear";
  if (c === "whoami") return `${person.name} · ${person.degree} · CGPA ${person.cgpa} · ${person.location}`;
  if (c === "projects") return systems.map((s) => s.name).concat(extraProjects.map((s) => s.name)).join("\n");
  if (c === "prs" || c === "git") return proof.map((p) => `${p.state} ${p.repo} — ${p.title}`).join("\n");
  if (c === "hackathons") return hackathons.map((h) => `${h.result} · ${h.name}`).join("\n");
  if (c === "certs") return certificates.map((x) => x.name).join("\n");
  if (c === "contact") return person.email;
  if (c.startsWith("open ")) return null;
  return `Unknown command: ${cmd}. Type help.`;
}
