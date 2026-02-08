"use client";

import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { quizQuestions } from "@/lib/quizzes";

export function QuizClient() {
  const searchParams = useSearchParams();
  const domain = searchParams.get("domain") || undefined;
  const conceptId = searchParams.get("concept") || undefined;

  const [questions, setQuestions] = useState(() => {
    if (conceptId) return quizQuestions.filter((q) => q.conceptId === conceptId);
    if (domain) return quizQuestions.filter((q) => q.domainId === domain);
    return [...quizQuestions];
  });
  const [order, setOrder] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setOrder(questions.map((_, i) => i).sort(() => Math.random() - 0.5));
  }, [questions.length]);

  const current = order[index] !== undefined ? questions[order[index]] : null;

  const handleAnswer = useCallback(
    (choiceIndex: number) => {
      if (showExplanation || !current) return;
      setSelected(choiceIndex);
      setShowExplanation(true);
      if (choiceIndex === current.correctIndex) setCorrectCount((c) => c + 1);
    },
    [current, showExplanation]
  );

  const next = useCallback(() => {
    if (index + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setShowExplanation(false);
  }, [index, questions.length]);

  if (questions.length === 0) {
    return (
      <div className="space-y-4">
        <p className="text-muted">No questions for this domain.</p>
        <Link href="/practice" className="text-accent-cyan hover:underline">
          ← Back to Practice
        </Link>
      </div>
    );
  }

  if (done) {
    const pct = Math.round((correctCount / questions.length) * 100);
    return (
      <div className="space-y-6">
        <h1 className="text-xl font-bold text-white">Quiz complete</h1>
        <p className="text-accent-green text-2xl">
          {correctCount} / {questions.length} ({pct}%)
        </p>
        <Link
          href="/practice"
          className="inline-block px-4 py-2 rounded bg-accent-cyan text-bg font-bold hover:opacity-90"
        >
          Back to Practice
        </Link>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="text-muted">
        Loading… <Link href="/practice" className="text-accent-cyan">Back</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between text-sm text-muted">
        <span>
          Question {index + 1} of {questions.length}
        </span>
        <span className="text-accent-amber">No going back (assessment rule)</span>
      </div>

      <div className="p-4 rounded-lg border border-border bg-bg-card">
        <p className="text-white font-medium mb-4">{current.question}</p>
        <ul className="space-y-2">
          {current.options.map((opt, i) => {
            const isCorrect = i === current.correctIndex;
            const isWrong = selected === i && !isCorrect;
            let style = "border-border bg-bg-card hover:border-accent-cyan";
            if (showExplanation) {
              if (isCorrect) style = "border-accent-green bg-accent-green/10";
              else if (isWrong) style = "border-accent-rose bg-accent-rose/10";
            }
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => handleAnswer(i)}
                  disabled={showExplanation}
                  className={`w-full text-left py-3 px-4 rounded border transition-colors ${style}`}
                >
                  {opt}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {showExplanation && (
        <div className="p-4 rounded-lg border border-accent-cyan/50 bg-bg-card">
          <p className="text-sm text-accent-cyan font-bold mb-1">Explanation</p>
          <p className="text-sm text-white/90">{current.explanation}</p>
          <button
            type="button"
            onClick={next}
            className="mt-4 px-4 py-2 rounded bg-accent-cyan text-bg font-bold hover:opacity-90"
          >
            {index + 1 >= questions.length ? "Finish" : "Next"}
          </button>
        </div>
      )}
    </div>
  );
}
