import { notFound } from "next/navigation";
import Link from "next/link";
import { concepts } from "@/lib/concepts";
import { domains } from "@/lib/domains";
import { AsciiDiagram } from "@/components/AsciiDiagram";

export default async function ConceptPage({
  params,
}: {
  params: Promise<{ slug: string }> | { slug: string };
}) {
  const resolved = await Promise.resolve(params);
  const { slug } = resolved;
  const concept = concepts.find((c) => c.id === slug);
  if (!concept) notFound();

  const domain = domains.find((d) => d.id === concept.domainId);

  return (
    <article className="space-y-6">
      <nav className="text-sm text-muted">
        <Link href="/learn" className="hover:text-accent-cyan">
          Concepts
        </Link>
        {domain && (
          <>
            {" / "}
            <span className="text-accent-cyan">{domain.name}</span>
          </>
        )}
      </nav>

      <header>
        <h1 className="text-xl font-bold text-white">{concept.title}</h1>
        <p className="text-muted mt-1">{concept.definition}</p>
      </header>

      <section>
        <h2 className="text-sm font-bold text-accent-amber mb-2">
          From scratch
        </h2>
        <ul className="list-none space-y-2 text-sm">
          {concept.fromScratch.map((step, i) => (
            <li key={i} className="text-white/90">
              {step}
            </li>
          ))}
        </ul>
      </section>

      {concept.ascii && (
        <section>
          <h2 className="text-sm font-bold text-accent-cyan mb-2">Diagram</h2>
          <AsciiDiagram ascii={concept.ascii} />
        </section>
      )}

      {concept.commands && concept.commands.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-accent-green mb-2">
            Commands
          </h2>
          <ul className="space-y-3">
            {concept.commands.map((cmd, i) => (
              <li key={i}>
                <span className="text-muted text-sm">{cmd.label}</span>
                <pre className="mt-1 p-3 rounded bg-bg-card border border-border text-accent-green text-sm overflow-x-auto">
                  {cmd.code}
                </pre>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="text-sm font-bold text-accent-violet mb-2">Summary</h2>
        <ul className="list-disc list-inside text-sm text-white/90 space-y-1">
          {concept.summary.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </section>

      {concept.errorHandling && concept.errorHandling.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-accent-rose mb-2">Possible errors & handling</h2>
          <ul className="list-none space-y-2 text-sm">
            {concept.errorHandling.map((e, i) => (
              <li key={i} className="text-white/90 pl-0 border-l-2 border-accent-rose/50 pl-3">
                {e}
              </li>
            ))}
          </ul>
        </section>
      )}

      {concept.talkingPoints && concept.talkingPoints.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-accent-amber mb-2">Talking points (interview)</h2>
          <ul className="list-disc list-inside text-sm text-white/90 space-y-1">
            {concept.talkingPoints.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {concept.related && concept.related.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-muted mb-2">Related</h2>
          <ul className="flex flex-wrap gap-2">
            {concept.related.map((id) => {
              const r = concepts.find((c) => c.id === id);
              return r ? (
                <li key={id}>
                  <Link
                    href={`/learn/${r.id}`}
                    className="text-sm text-accent-cyan hover:underline"
                  >
                    {r.title}
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </section>
      )}

      <section className="flex flex-wrap gap-3 pt-2">
        <Link
          href={`/practice/quiz?concept=${concept.id}`}
          className="px-3 py-2 rounded bg-accent-green text-bg text-sm font-bold hover:opacity-90"
        >
          Test this concept
        </Link>
        <Link href="/learn" className="text-accent-cyan hover:underline text-sm">
          ← Back to concepts
        </Link>
      </section>
    </article>
  );
}
