"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { faq, nav, person, proof, systems } from "@/lib/content";

export function Search() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const openEv = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-search", openEv);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-search", openEv);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href === "/resume" ||
      href.endsWith(".pdf")
    ) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(href);
  };

  if (!open) return null;

  return (
    <div className="cmdk-root">
      <div data-overlay onClick={() => setOpen(false)} />
      <Command label="Search" loop>
        <div data-box>
          <Command.Input
            autoFocus
            placeholder="Search systems, log, stamps, FAQ"
            aria-label="Search systems, log, stamps, and FAQ"
          />
          <Command.List>
            <Command.Empty>Nothing matches.</Command.Empty>
            <Command.Group heading="Move">
              {nav.map((n) => (
                <Command.Item key={n.id} onSelect={() => go(n.href)}>
                  {n.label}
                  <span className="serial">{n.id}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Projects">
              {systems.map((s) => (
                <Command.Item key={s.slug} onSelect={() => go(`/systems/${s.slug}`)}>
                  {s.name}
                  <span className="serial">{s.kind}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Stamps">
              {proof.map((p) => (
                <Command.Item key={p.href} onSelect={() => go(p.href)}>
                  {p.title}
                  <span className="serial">{p.repo}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="FAQ">
              {faq.map((f) => (
                <Command.Item key={f.q} onSelect={() => go("/#faq")}>
                  {f.q}
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Signal">
              <Command.Item onSelect={() => go(person.github)}>GitHub</Command.Item>
              <Command.Item onSelect={() => go(person.resume)}>Resume</Command.Item>
              <Command.Item onSelect={() => go(`mailto:${person.email}`)}>Mail</Command.Item>
            </Command.Group>
          </Command.List>
        </div>
      </Command>
    </div>
  );
}
