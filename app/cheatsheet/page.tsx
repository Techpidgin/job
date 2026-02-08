import { cheatsheetSections } from "@/lib/cheatsheet";
import { domains } from "@/lib/domains";

const domainNames: Record<string, string> = Object.fromEntries(
  domains.map((d) => [d.id, d.name])
);

export default function CheatsheetPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-2xl font-bold text-white">Cheat sheet</h1>
        <p className="text-muted text-sm mt-1">
          Commands and concepts at a glance. Concise and up to date.
        </p>
      </header>

      {cheatsheetSections.map((section) => (
        <section key={section.id} className="border border-border rounded-lg overflow-hidden">
          <h2 className="px-4 py-3 bg-bg-card text-accent-cyan font-bold text-sm border-b border-border">
            {section.title}
            {domainNames[section.domainId] && (
              <span className="text-muted font-normal ml-2">
                ({domainNames[section.domainId]})
              </span>
            )}
          </h2>
          <ul className="divide-y divide-border">
            {section.items.map((item, i) => (
              <li key={i} className="px-4 py-3 bg-bg">
                <p className="text-white font-medium text-sm">{item.title}</p>
                <p className="text-muted text-sm mt-0.5">{item.content}</p>
                {item.code && (
                  <pre className="mt-2 p-2 rounded bg-bg-card border border-border text-accent-green text-xs overflow-x-auto">
                    {item.code}
                  </pre>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
