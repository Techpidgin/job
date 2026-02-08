"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import Link from "next/link";
import { codeChallenges } from "@/lib/codeChallenges";
import { AsciiDiagram } from "@/components/AsciiDiagram";

export default function CodePage() {
  const searchParams = useSearchParams();
  const timed = searchParams.get("timed") === "1";
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(0);

  const challenge = useMemo(
    () => (selectedId ? codeChallenges.find((c) => c.id === selectedId) : null),
    [selectedId]
  );

  if (challenge) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => setSelectedId(null)}
          className="text-accent-cyan hover:underline"
        >
          ← All challenges
        </button>
        <h1 className="text-xl font-bold text-white">{challenge.title}</h1>
        <p className="text-sm text-muted">
          {challenge.language} · {challenge.timeLimitMinutes} min
          {timed && <span className="text-accent-amber ml-2">(timed mode)</span>}
        </p>
        <div className="prose prose-invert max-w-none">
          <p className="text-white/90">{challenge.statement}</p>
        </div>
        <section>
          <h2 className="text-sm font-bold text-accent-cyan mb-2">Examples</h2>
          <ul className="space-y-2 text-sm">
            {challenge.examples.map((ex, i) => (
              <li key={i} className="p-3 rounded bg-bg-card border border-border">
                <span className="text-muted">Input:</span> <code className="text-accent-violet">{ex.input}</code>
                <br />
                <span className="text-muted">Output:</span> <code className="text-accent-green">{ex.output}</code>
              </li>
            ))}
          </ul>
        </section>
        {challenge.solutionAscii && (
          <section>
            <h2 className="text-sm font-bold text-accent-amber mb-2">Solution idea</h2>
            <AsciiDiagram ascii={challenge.solutionAscii} />
          </section>
        )}
        <section>
          <h2 className="text-sm font-bold text-accent-green mb-2">Starter code</h2>
          <pre className="p-4 rounded bg-bg-card border border-border text-accent-green text-sm overflow-x-auto">
            {challenge.starterCode}
          </pre>
        </section>
        {challenge.hints.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-muted mb-2">Hints</h2>
            {challenge.hints.slice(0, showHint + 1).map((h, i) => (
              <p key={i} className="text-sm text-muted mb-1">
                {i + 1}. {h}
              </p>
            ))}
            {showHint < challenge.hints.length && (
              <button
                type="button"
                onClick={() => setShowHint((n) => n + 1)}
                className="mt-2 text-sm text-accent-cyan hover:underline"
              >
                Show next hint
              </button>
            )}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white">Coding tests</h1>
        <p className="text-muted text-sm mt-1">
          Data structures, OOP, APIs. Run code locally or in your IDE; time yourself.
        </p>
      </header>
      <ul className="space-y-2">
        {codeChallenges.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => setSelectedId(c.id)}
              className="w-full text-left py-3 px-4 rounded-lg border border-border bg-bg-card hover:border-accent-amber transition-colors"
            >
              <span className="text-white font-medium">{c.title}</span>
              <span className="text-muted text-sm block mt-1">
                {c.language} · {c.timeLimitMinutes} min
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Link href="/practice" className="text-accent-cyan hover:underline">
        ← Back to Practice
      </Link>
    </div>
  );
}
