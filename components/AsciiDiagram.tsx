type Props = { ascii: string; className?: string };

export function AsciiDiagram({ ascii, className = "" }: Props) {
  return (
    <pre
      className={`ascii-diagram text-accent-cyan font-mono text-sm leading-relaxed p-4 rounded-lg border border-border bg-bg-card overflow-x-auto ${className}`}
    >
      {ascii}
    </pre>
  );
}
