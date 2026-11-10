"use client";

import { person } from "@/lib/content";

function Icon({ d, label }: { d: string; label: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <title>{label}</title>
      <path fill="currentColor" d={d} />
    </svg>
  );
}

const items = [
  {
    href: `mailto:${person.email}`,
    label: "Email",
    d: "M3 5h18v14H3V5zm9 7 9-6H3l9 6zm0 2.2L3 8.2V17h18V8.2L12 14.2z",
  },
  {
    href: person.github,
    label: "GitHub",
    d: "M12 2C6.5 2 2 6.6 2 12.2c0 4.5 2.9 8.3 6.9 9.6.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.7.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10.2 10.2 0 0 0 22 12.2C22 6.6 17.5 2 12 2z",
    extra: { target: "_blank", rel: "noreferrer" as const },
  },
  {
    href: person.linkedin,
    label: "LinkedIn",
    d: "M6.5 9H4V20h2.5V9zM5.2 4A1.6 1.6 0 1 0 5.2 7.2 1.6 1.6 0 0 0 5.2 4zM20 20h-2.5v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H11V9h2.4v1.5h.1c.3-.6 1.2-1.7 2.8-1.7 3 0 3.6 2 3.6 4.6V20z",
    extra: { target: "_blank", rel: "noreferrer" as const },
  },
];

export function Socials() {
  return (
    <div className="socials">
      {items.map((item) => (
        <a key={item.label} href={item.href} className="social" aria-label={item.label} {...item.extra}>
          <Icon d={item.d} label={item.label} />
          <span className="social-label">{item.label}</span>
        </a>
      ))}
    </div>
  );
}
