import Link from "next/link";
import { domains } from "@/lib/domains";

const colorClass: Record<string, string> = {
  "accent-cyan": "text-accent-cyan",
  "accent-green": "text-accent-green",
  "accent-amber": "text-accent-amber",
  "accent-violet": "text-accent-violet",
  "accent-rose": "text-accent-rose",
  "accent-blue": "text-accent-blue",
};

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white mb-1">
          Agriportance DevOps Prep
        </h1>
        <p className="text-muted text-sm">
          Cloud & DevOps Backend Engineer · TestGorilla 60–90 min assessment
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/learn"
          className="block p-5 rounded-lg border border-border bg-bg-card hover:border-accent-cyan transition-colors"
        >
          <h2 className={`font-bold ${colorClass["accent-cyan"]}`}>Concepts</h2>
          <p className="text-muted text-sm mt-1">
            Deep dive from scratch: Linux, IaC, CI/CD, Containers, Backend, Git, Cloud, DevSecOps
          </p>
        </Link>
        <Link
          href="/practice"
          className="block p-5 rounded-lg border border-border bg-bg-card hover:border-accent-green transition-colors"
        >
          <h2 className={`font-bold ${colorClass["accent-green"]}`}>Practice</h2>
          <p className="text-muted text-sm mt-1">
            Quizzes and coding tests (Python/Go, SQL) tailored to the assessment
          </p>
        </Link>
        <Link
          href="/cheatsheet"
          className="block p-5 rounded-lg border border-border bg-bg-card hover:border-accent-amber transition-colors"
        >
          <h2 className={`font-bold ${colorClass["accent-amber"]}`}>Cheat Sheet</h2>
          <p className="text-muted text-sm mt-1">
            Commands and concepts at a glance
          </p>
        </Link>
        <Link
          href="/diagrams"
          className="block p-5 rounded-lg border border-border bg-bg-card hover:border-accent-violet transition-colors"
        >
          <h2 className={`font-bold ${colorClass["accent-violet"]}`}>Diagrams</h2>
          <p className="text-muted text-sm mt-1">
            ASCII pipeline flows, Blue-Green, K8s, Terraform, Git
          </p>
        </Link>
      </section>

      <section>
        <h2 className="text-lg font-bold text-white mb-3">Domains</h2>
        <ul className="space-y-2">
          {domains.map((d) => (
            <li key={d.id}>
              <Link
                href={`/learn#${d.id}`}
                className={`block py-2 px-3 rounded border border-border bg-bg-card hover:border-accent-cyan ${colorClass[d.color] || "text-white"}`}
              >
                {d.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-wrap gap-3">
        <Link
          href="/simulator"
          className="px-4 py-2 rounded bg-accent-cyan text-bg font-bold hover:opacity-90"
        >
          Start mock assessment
        </Link>
        <Link
          href="/progress"
          className="px-4 py-2 rounded border border-accent-amber text-accent-amber hover:bg-accent-amber/10"
        >
          Progress
        </Link>
      </section>
    </div>
  );
}
