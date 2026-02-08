import Link from "next/link";
import { domains } from "@/lib/domains";
import { concepts } from "@/lib/concepts";

const colorClass: Record<string, string> = {
  "accent-cyan": "text-accent-cyan",
  "accent-green": "text-accent-green",
  "accent-amber": "text-accent-amber",
  "accent-violet": "text-accent-violet",
  "accent-rose": "text-accent-rose",
  "accent-blue": "text-accent-blue",
};

export default function LearnPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">Concepts & meaning</h1>
        <p className="text-muted text-sm mt-1">
          From scratch: definitions, commands, and summaries. Deep and concise.
        </p>
      </header>

      {domains.map((domain) => {
        const domainConcepts = concepts.filter((c) => c.domainId === domain.id);
        return (
          <section key={domain.id} id={domain.id}>
            <h2 className={`text-lg font-bold mb-3 ${colorClass[domain.color]}`}>
              {domain.name}
            </h2>
            <ul className="space-y-2">
              {domainConcepts.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/learn/${c.id}`}
                    className="block py-3 px-4 rounded-lg border border-border bg-bg-card hover:border-accent-cyan transition-colors"
                  >
                    <span className="text-white font-medium">{c.title}</span>
                    <p className="text-muted text-sm mt-1 line-clamp-1">
                      {c.definition}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
