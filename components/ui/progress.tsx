interface ProgressProps {
  value: number;
}

export function Progress({ value }: ProgressProps) {
  const safeValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
      <div
        className="h-full rounded-full bg-violet-500 transition-all duration-500"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}