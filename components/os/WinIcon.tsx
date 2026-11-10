const art: Record<string, string> = {
  finder: "/icons/finder.png",
  projects: "/icons/finder.png",
  notes: "/icons/notes.png",
  github: "/icons/github.png",
  git: "/icons/github.png",
  linkedin: "/icons/linkedin.png",
  terminal: "/icons/terminal.png",
  messages: "/icons/messages.png",
  mail: "/icons/messages.png",
  photos: "/icons/photos.png",
  resume: "/icons/resume.png",
};

export function WinIcon({ id, size = 48 }: { id: string; size?: number }) {
  if (art[id]) {
    return (
      <img
        src={art[id]}
        width={size}
        height={size}
        alt=""
        draggable={false}
        style={{ display: "block", width: size, height: size, objectFit: "contain" }}
      />
    );
  }
  const common = { width: size, height: size, viewBox: "0 0 48 48", "aria-hidden": true as const };
  if (id === "projects" || id === "finder") {
    return (
      <svg {...common}>
        <path d="M6 14h12l3 3h21v23H6V14z" fill="#f5c04a" />
        <path d="M6 20h36v20H6V20z" fill="#ffd56a" />
        <path d="M6 20h36v3H6z" fill="#e6b23c" />
        <path d="M6 14h12l3 3H6v-3z" fill="#e8b84a" />
      </svg>
    );
  }
  if (id === "experience") {
    return (
      <svg {...common}>
        <rect x="7" y="8" width="34" height="32" rx="2" fill="#fff" stroke="#d0d0d0" />
        <rect x="7" y="8" width="34" height="10" fill="#0078d7" />
        <rect x="14" y="5" width="3" height="6" rx="1" fill="#5b5b5b" />
        <rect x="31" y="5" width="3" height="6" rx="1" fill="#5b5b5b" />
        <rect x="16" y="24" width="16" height="3" fill="#1a1a1a" />
        <rect x="16" y="30" width="10" height="3" fill="#6b6b6b" />
      </svg>
    );
  }
  if (id === "notes") {
    return (
      <svg {...common}>
        <rect x="11" y="5" width="26" height="38" rx="2" fill="#ffe56a" />
        <rect x="11" y="5" width="26" height="8" fill="#f0cc22" />
        <path d="M16 20h16M16 26h16M16 32h11" stroke="#3a3a3a" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg {...common}>
        <rect x="6" y="6" width="36" height="36" rx="4" fill="#0a66c2" />
        <rect x="13" y="14" width="4.2" height="4.2" fill="#fff" />
        <rect x="13" y="20.5" width="4.2" height="13" fill="#fff" />
        <path d="M21 33.5V23.2c0-2.1 1.6-3.4 3.6-3.4 2.2 0 3.4 1.4 3.4 3.6v10.1h-4.2v-8.6c0-1.2-.5-1.9-1.4-1.9s-1.4.7-1.4 1.9v8.6H21z" fill="#fff" />
      </svg>
    );
  }
  if (id === "git" || id === "github") {
    return (
      <svg {...common}>
        <path d="M14 6h14l8 8v28H14V6z" fill="#fff" stroke="#c8c8c8" />
        <path d="M28 6v8h8" fill="#e6e6e6" />
        <path d="M18 24h8M18 29h12M18 34h10" stroke="#0078d7" strokeWidth="2" />
        <circle cx="33" cy="34" r="6" fill="#107c10" />
        <path d="M31 34l1.4 1.5L35.5 32" fill="none" stroke="#fff" strokeWidth="1.6" />
      </svg>
    );
  }
  if (id === "hackathons") {
    return (
      <svg {...common}>
        <path d="M16 8h16v8a8 8 0 0 1-16 0V8z" fill="#ffb900" />
        <path d="M16 12H10a6 6 0 0 0 6 8M32 12h6a6 6 0 0 1-6 8" fill="none" stroke="#0078d7" strokeWidth="2.4" />
        <rect x="21" y="24" width="6" height="8" fill="#5b5b5b" />
        <rect x="16" y="32" width="16" height="4" rx="1" fill="#0078d7" />
      </svg>
    );
  }
  if (id === "resume") {
    return (
      <svg {...common}>
        <path d="M12 4h16l8 8v32H12V4z" fill="#fff" stroke="#d0d0d0" />
        <path d="M28 4v8h8" fill="#f2f2f2" />
        <rect x="12" y="18" width="24" height="8" fill="#e81123" />
        <rect x="16" y="21" width="8" height="2" fill="#fff" />
        <path d="M16 31h16M16 35h12" stroke="#b4b4b4" strokeWidth="1.4" />
      </svg>
    );
  }
  if (id === "photos") {
    return (
      <svg {...common}>
        <rect x="6" y="8" width="36" height="32" rx="3" fill="#0078d7" />
        <circle cx="17" cy="18" r="3" fill="#ffb900" />
        <path d="M8 34l10-10 6 6 6-8 10 12H8z" fill="#fff" />
      </svg>
    );
  }
  if (id === "mail" || id === "messages") {
    return (
      <svg {...common}>
        <rect x="6" y="12" width="36" height="24" rx="2" fill="#0078d7" />
        <path d="M8 14l16 12L40 14" fill="none" stroke="#fff" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "terminal") {
    return (
      <svg {...common}>
        <rect x="6" y="8" width="36" height="32" rx="2" fill="#0c0c0c" />
        <path d="M12 18l6 5-6 5M22 28h12" stroke="#ccc" strokeWidth="2" fill="none" />
      </svg>
    );
  }
  if (id === "certs") {
    return (
      <svg {...common}>
        <rect x="8" y="8" width="32" height="24" rx="1" fill="#fff" stroke="#d0d0d0" />
        <path d="M12 14h16M12 18h12" stroke="#0078d7" strokeWidth="1.6" />
        <circle cx="30" cy="30" r="7" fill="#ffb900" stroke="#c48a00" />
        <path d="M27 36l-2 6 5-3 5 3-2-6" fill="#0078d7" />
      </svg>
    );
  }
  if (id === "skills") {
    return (
      <svg {...common}>
        <circle cx="24" cy="24" r="8" fill="none" stroke="#5b5b5b" strokeWidth="3" />
        <path d="M24 6v6M24 36v6M6 24h6M36 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4" stroke="#0078d7" strokeWidth="3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="24" cy="18" r="8" fill="#0078d7" />
      <path d="M10 40c2-8 8-12 14-12s12 4 14 12" fill="#0078d7" />
    </svg>
  );
}
