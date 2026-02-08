import { Suspense } from "react";
import { QuizClient } from "./QuizClient";

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="text-muted">Loading quiz…</div>}>
      <QuizClient />
    </Suspense>
  );
}
