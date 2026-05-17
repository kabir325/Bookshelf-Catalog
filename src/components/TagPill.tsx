import { cn } from "@/lib/utils";

export default function TagPill({
  label,
  tone = "sage",
  active = false,
  className,
}: {
  label: string;
  tone?: "sage" | "sand";
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors",
        tone === "sage" && !active && "border-sage/35 bg-sage/10 text-sage",
        tone === "sand" && !active && "border-sand/40 bg-sand/10 text-ink",
        active && "border-ink/60 bg-ink text-paper",
        className,
      )}
    >
      {label}
    </span>
  );
}

