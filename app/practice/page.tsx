import Link from "next/link";
import { domains } from "@/lib/domains";
import { quizQuestions } from "@/lib/quizzes";

const domainNames: Record<string, string> = Object.fromEntries(
  domains.map((d) => [d.id, d.name])
);

const byDomain = quizQuestions.reduce(
  (acc, q) => {
    acc[q.domainId] = (acc[q.domainId] || 0) + 1;
    return acc;
  },
  {} as Record<string, number>
);

export default function PracticePage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">Practice</h1>
        <p className="text-muted text-sm mt-1">
          Quizzes and coding tests for the assessment. No going back — mirror real test rules.
        </p>
      </header>

      <section>
        <h2 className="text-lg font-bold text-accent-cyan mb-3">Quizzes</h2>
        <p className="text-muted text-sm mb-4">
          {quizQuestions.length} questions across domains. One question at a time; no back button.
        </p>
        <ul className="space-y-2">
          {domains.map((d) => {
            const count = byDomain[d.id] || 0;
            if (count === 0) return null;
            return (
              <li key={d.id}>
                <Link
                  href={`/practice/quiz?domain=${d.id}`}
                  className="block py-3 px-4 rounded-lg border border-border bg-bg-card hover:border-accent-green transition-colors"
                >
                  <span className="text-white font-medium">{d.name}</span>
                  <span className="text-accent-green text-sm ml-2">
                    {count} questions
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          href="/practice/quiz"
          className="inline-block mt-4 px-4 py-2 rounded bg-accent-green text-bg font-bold hover:opacity-90"
        >
          All domains (mixed)
        </Link>
      </section>

      <section>
        <h2 className="text-lg font-bold text-accent-amber mb-3">Coding tests</h2>
        <p className="text-muted text-sm mb-4">
          Timed logic problems in Python or Go: data structures, OOP, simple APIs.
        </p>
        <ul className="space-y-2">
          <li>
            <Link
              href="/practice/code"
              className="block py-3 px-4 rounded-lg border border-border bg-bg-card hover:border-accent-amber transition-colors"
            >
              <span className="text-white font-medium">Coding challenges</span>
              <span className="text-muted text-sm block mt-1">
                Python & Go · arrays, hashes, OOP
              </span>
            </Link>
          </li>
          <li>
            <Link
              href="/practice/code?timed=1"
              className="block py-3 px-4 rounded-lg border border-border bg-bg-card hover:border-accent-rose transition-colors"
            >
              <span className="text-white font-medium">Timed coding (15–30 min)</span>
              <span className="text-muted text-sm block mt-1">
                Simulates assessment coding slot
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
