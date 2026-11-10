"use client";

import { Command } from "cmdk";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, person, systems } from "@/lib/content";

export function CommandPalette() {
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
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-cmdk", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-cmdk", onOpen);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith("http") || href.startsWith("mailto:")) {
      window.location.href = href;
      return;
    }
    router.push(href);
  };

  if (!open) return null;

  return (
    <div className="cmdk-root">
      <div cmdk-overlay="" onClick={() => setOpen(false)} />
      <Command label="Inspect" loop>
        <div cmdk-dialog="">
          <Command.Input autoFocus placeholder="Inspect a system, jump, or open a link…" />
          <Command.List>
            <Command.Empty>Nothing matches.</Command.Empty>
            <Command.Group heading="Move">
              {nav.map((item) => (
                <Command.Item key={item.id} onSelect={() => go(item.href)}>
                  {item.label}
                  <span className="repo">{item.id}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Systems">
              {systems.map((s) => (
                <Command.Item key={s.slug} onSelect={() => go(`/systems/${s.slug}`)}>
                  {s.name}
                  <span className="repo">{s.kind}</span>
                </Command.Item>
              ))}
            </Command.Group>
            <Command.Group heading="Signal">
              <Command.Item onSelect={() => go(person.github)}>GitHub</Command.Item>
              <Command.Item onSelect={() => go(person.linkedin)}>LinkedIn</Command.Item>
              <Command.Item onSelect={() => go(person.resume)}>Resume PDF</Command.Item>
              <Command.Item onSelect={() => go(`mailto:${person.email}`)}>Email</Command.Item>
              <Command.Item onSelect={() => go("/api/messages")}>Inbox Database (/api/messages)</Command.Item>
            </Command.Group>
          </Command.List>
        </div>
      </Command>
    </div>
  );
}
