"use client";

type Props = {
  href: string;
  children: string;
  className?: string;
  external?: boolean;
};

export function SplitLink({ href, children, className, external }: Props) {
  return (
    <a
      href={href}
      className={`split-link ${className ?? ""}`}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children.split("").map((ch, i) => (
        <span key={`${ch}-${i}`} style={{ transitionDelay: `${i * 28}ms` }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </a>
  );
}
