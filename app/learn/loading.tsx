export default function LearnLoading() {
  return (
    <div className="space-y-8 animate-pulse">
      <div className="h-8 w-56 rounded bg-bg-card" />
      <div className="h-4 w-96 rounded bg-bg-card" />
      <div className="space-y-6 mt-8">
        {[1, 2, 3].map((i) => (
          <div key={i}>
            <div className="h-6 w-48 rounded bg-bg-card mb-3" />
            <div className="space-y-2">
              {[1, 2, 3].map((j) => (
                <div key={j} className="h-16 rounded-lg bg-bg-card" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
