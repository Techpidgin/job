import Link from "next/link";
import { domains } from "@/lib/domains";

export default function ProgressPage() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">Progress</h1>
        <p className="text-muted text-sm mt-1">
          Track readiness by domain. (Persisted progress can be added with localStorage or a backend.)
        </p>
      </header>

      <section className="p-6 rounded-lg border border-border bg-bg-card">
        <h2 className="text-accent-cyan font-bold mb-4">Readiness by domain</h2>
        <p className="text-muted text-sm mb-4">
          Complete quizzes and concepts to build readiness. Aim for 80%+ per domain for assessment day.
        </p>
        <ul className="space-y-2">
          {domains.map((d) => (
            <li key={d.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <span className="text-white">{d.name}</span>
              <span className="text-muted text-sm">—</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-6 rounded-lg border border-border bg-bg-card">
        <h2 className="text-accent-amber font-bold mb-2">Quick links</h2>
        <ul className="flex flex-wrap gap-3 text-sm">
          <Link href="/learn" className="text-accent-cyan hover:underline">Concepts</Link>
          <Link href="/practice" className="text-accent-cyan hover:underline">Practice</Link>
          <Link href="/cheatsheet" className="text-accent-cyan hover:underline">Cheat sheet</Link>
          <Link href="/diagrams" className="text-accent-cyan hover:underline">Diagrams</Link>
        </ul>
      </section>

      <Link href="/" className="block text-accent-cyan hover:underline">
        ← Dashboard
      </Link>
    </div>
  );
}
