import { archive, person, proof, systems, timeline } from "@/lib/content";

export function GET() {
  const body = `# ${person.name}

${person.sentence}

- Email: ${person.email}
- GitHub: ${person.github}
- LinkedIn: ${person.linkedin}
- Education: ${person.degree}, ${person.school}, ${person.years}, CGPA ${person.cgpa}

## Systems
${systems
  .map(
    (s) => `### ${s.name}
${s.outcome}
${s.summary}
Stack: ${s.stack.join(", ")}
${s.repo ? `Repo: ${s.repo}` : ""}
${s.live ? `Live: ${s.live}` : ""}`,
  )
  .join("\n\n")}

## Timeline
${timeline
  .map((t) => `- ${t.when} — ${t.title}, ${t.org}. ${t.bullets.join(" ")}`)
  .join("\n")}

## Open source
${proof.map((p) => `- ${p.state.toUpperCase()} ${p.repo}: ${p.title} ${p.href}`).join("\n")}

## Archive
${archive.map((a) => `- ${a.year} ${a.name} (${a.kind})${a.href ? ` ${a.href}` : ""}`).join("\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
