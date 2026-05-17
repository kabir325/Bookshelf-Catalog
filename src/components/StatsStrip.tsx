import { cn } from "@/lib/utils";

export default function StatsStrip({
  total,
  avgRating,
  className,
}: {
  total: number;
  avgRating: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-3 rounded-xl border border-ink/10 bg-paper/55 p-4 shadow-card",
        "sm:grid-cols-4",
        className,
      )}
    >
      <Stat label="Books" value={total.toString()} />
      <Stat label="Avg rating" value={avgRating ? avgRating.toFixed(1) : "—"} />
      <Stat label="View" value="Covers" />
      <Stat label="Storage" value="Local" />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
        {label}
      </div>
      <div className="text-lg font-semibold tracking-tight text-ink">{value}</div>
    </div>
  );
}

