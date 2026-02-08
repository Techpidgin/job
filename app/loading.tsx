export default function Loading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-8 w-64 rounded bg-bg-card" />
      <div className="h-4 w-full max-w-md rounded bg-bg-card" />
      <div className="grid gap-4 sm:grid-cols-2 mt-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-24 rounded-lg bg-bg-card" />
        ))}
      </div>
      <div className="h-32 rounded-lg bg-bg-card" />
    </div>
  );
}
