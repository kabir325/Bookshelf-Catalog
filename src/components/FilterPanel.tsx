import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import TagPill from "@/components/TagPill";

export type SortKey = "recent" | "title" | "author" | "rating";

export default function FilterPanel({
  tags,
  selectedTags,
  minRating,
  sort,
  onToggleTag,
  onMinRatingChange,
  onSortChange,
  onClear,
  title,
  onClose,
  className,
}: {
  title?: string;
  tags: string[];
  selectedTags: Set<string>;
  minRating: number;
  sort: SortKey;
  onToggleTag: (tag: string) => void;
  onMinRatingChange: (value: number) => void;
  onSortChange: (value: SortKey) => void;
  onClear: () => void;
  onClose?: () => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-ink/10 bg-paper/60 p-4 shadow-card",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-display text-sm font-semibold tracking-tight text-ink">
            {title ?? "Filters"}
          </div>
          <div className="mt-1 text-xs tracking-wide text-ink/60">
            Narrow by tag, rating, and sort order
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onClear}
            className="rounded-lg border border-ink/12 bg-paper/65 px-3 py-2 text-xs font-medium tracking-wide text-ink transition-colors hover:bg-paper/85"
            type="button"
          >
            Clear
          </button>
          {onClose ? (
            <button
              onClick={onClose}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink/12 bg-paper/65 text-ink transition-colors hover:bg-paper/85"
              aria-label="Close filters"
              type="button"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 space-y-5">
        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
            Tags
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.length ? (
              tags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onToggleTag(tag)}
                  className="rounded-full"
                >
                  <TagPill label={tag} active={selectedTags.has(tag)} />
                </button>
              ))
            ) : (
              <div className="text-sm text-ink/60">No tags yet</div>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
              Minimum rating
            </div>
            <div className="text-xs font-medium tracking-wide text-ink/70">
              {minRating}+
            </div>
          </div>
          <input
            type="range"
            min={0}
            max={5}
            step={1}
            value={minRating}
            onChange={(e) => onMinRatingChange(Number(e.target.value))}
            className="mt-3 w-full accent-sand"
          />
        </div>

        <div>
          <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
            Sort
          </div>
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortKey)}
            className="mt-2 h-11 w-full rounded-xl border border-ink/12 bg-paper/70 px-3 text-sm text-ink shadow-card focus:border-ink/25 focus:bg-paper/85 focus:shadow-ring"
          >
            <option value="recent">Recently finished</option>
            <option value="title">Title (A–Z)</option>
            <option value="author">Author (A–Z)</option>
            <option value="rating">Rating (High–Low)</option>
          </select>
        </div>
      </div>
    </div>
  );
}

