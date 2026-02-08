import { diagrams } from "@/lib/diagrams";
import { domains } from "@/lib/domains";
import { AsciiDiagram } from "@/components/AsciiDiagram";

const domainNames: Record<string, string> = Object.fromEntries(
  domains.map((d) => [d.id, d.name])
);

export default function DiagramsPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-white">Diagrams</h1>
        <p className="text-muted text-sm mt-1">
          ASCII pipeline flows and solution sketches. Copy-paste friendly.
        </p>
      </header>

      {diagrams.map((d) => (
        <section
          key={d.id}
          className="rounded-lg border border-border bg-bg-card overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-border flex flex-wrap items-baseline gap-2">
            <h2 className="text-accent-cyan font-bold">{d.title}</h2>
            {d.domainId && (
              <span className="text-muted text-sm">
                {domainNames[d.domainId] || d.domainId}
              </span>
            )}
          </div>
          <p className="px-4 py-2 text-muted text-sm">{d.description}</p>
          <div className="px-4 pb-4">
            <AsciiDiagram ascii={d.ascii} />
          </div>
        </section>
      ))}
    </div>
  );
}
