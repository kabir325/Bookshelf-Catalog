import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RatingStars({
  value,
  size = "sm",
  className,
}: {
  value: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const iconSize = size === "sm" ? 14 : 18;

  return (
    <div className={cn("inline-flex items-center gap-1", className)}>
      {Array.from({ length: 5 }).map((_, idx) => {
        const filled = idx + 1 <= value;
        return (
          <Star
            key={idx}
            size={iconSize}
            className={cn(
              "transition-colors",
              filled ? "fill-sand text-sand" : "text-ink/25",
            )}
          />
        );
      })}
    </div>
  );
}

