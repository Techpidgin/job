"use client";

import { useState } from "react";
import Link from "next/link";

export default function SimulatorPage() {
  const [started, setStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-white">Mock assessment</h1>
        <p className="text-muted text-sm mt-1">
          Simulates the 60–90 min TestGorilla format. No going back; full-screen recommended.
        </p>
      </header>

      {!accepted ? (
        <section className="p-6 rounded-lg border border-border bg-bg-card space-y-4">
          <h2 className="text-lg font-bold text-accent-amber">Rules (mirror real assessment)</h2>
          <ul className="list-disc list-inside text-sm text-white/90 space-y-1">
            <li>60–90 minutes total</li>
            <li>No switching tabs (full-screen mode)</li>
            <li>No going back to previous questions</li>
            <li>Webcam proctoring in the real test — we don’t record</li>
          </ul>
          <p className="text-muted text-sm">
            This mock runs a shortened mix: DevOps MC, situational, one coding task, and a short cognitive block.
          </p>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="rounded border-border bg-bg"
            />
            <span className="text-sm">I understand and will not go back or switch tabs during the mock</span>
          </label>
          <button
            type="button"
            disabled={!accepted}
            onClick={() => setStarted(true)}
            className="px-4 py-2 rounded bg-accent-cyan text-bg font-bold disabled:opacity-50 hover:opacity-90"
          >
            Start mock assessment
          </button>
        </section>
      ) : !started ? (
        <p className="text-muted">Click the button above to start.</p>
      ) : (
        <section className="p-6 rounded-lg border border-accent-green bg-accent-green/10">
          <p className="text-accent-green font-medium">
            Mock flow would run here: MC → Situational → Coding → Cognitive. For now, use the individual Practice sections to simulate. A full timed run can be added later.
          </p>
          <Link href="/practice" className="inline-block mt-4 text-accent-cyan hover:underline">
            Go to Practice →
          </Link>
        </section>
      )}

      <Link href="/" className="block text-accent-cyan hover:underline">
        ← Dashboard
      </Link>
    </div>
  );
}
