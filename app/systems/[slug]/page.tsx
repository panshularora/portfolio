import { getSystem, systems } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return systems.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const system = getSystem(slug);
  if (!system) return {};
  return {
    title: `${system.name} · ${system.kind} | Panshul Arora`,
    description: system.outcome,
  };
}

export default async function SystemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const system = getSystem(slug);
  if (!system) notFound();

  return (
    <main id="content" className="wrap dossier">
      <Link className="back" href="/#work" aria-label="Back to projects">
        Back to projects
      </Link>
      <p className="kicker">
        {system.year} · {system.kind}
      </p>
      <h1>{system.name}</h1>
      <p className="lede">{system.outcome}</p>
      <p className="lede">{system.summary}</p>
      <div className="hud-actions">
        {system.repo ? (
          <a
            className="btn"
            href={system.repo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${system.name} GitHub repository (opens in new tab)`}
          >
            Repository
          </a>
        ) : null}
        {system.live ? (
          <a
            className="btn btn-fill"
            href={system.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`${system.name} live demo (opens in new tab)`}
          >
            Live
          </a>
        ) : null}
      </div>
      <div className="tags" style={{ marginTop: "1rem" }}>
        {system.stack.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="axis" style={{ marginTop: "1.6rem" }}>
        {system.stages.map((st) => (
          <span key={st.id}>
            <b>{st.label}</b> {st.detail}
          </span>
        ))}
      </div>

      <div className="blocks">
        <div className="block">
          <h2>Constraints</h2>
          <ul>
            {system.constraints.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="block">
          <h2>What failed</h2>
          <ul>
            {system.failures.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="block">
          <h2>Measured</h2>
          <ul>
            {system.measured.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <div className="block">
          <h2>What I would redo</h2>
          <p className="lede" style={{ margin: 0 }}>
            {system.redo}
          </p>
        </div>
      </div>
    </main>
  );
}
