import { Download, Plus, Search, SlidersHorizontal, Upload } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function TopBar({
  query,
  onQueryChange,
  onOpenFilters,
  onAdd,
  onExport,
  onImportClick,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  onOpenFilters: () => void;
  onAdd: () => void;
  onExport: () => void;
  onImportClick: () => void;
}) {
  return (
    <div className="sticky top-0 z-30 border-b border-ink/10 bg-paper/60 backdrop-blur">
      <div className="container">
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="min-w-0">
              <div className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">
                Bookshelf Catalog
              </div>
              <div className="text-xs tracking-wide text-ink/60">
                A quiet archive of finished reads
              </div>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <ActionButton onClick={onImportClick} icon={<Upload size={16} />}>
              Import
            </ActionButton>
            <ActionButton onClick={onExport} icon={<Download size={16} />}>
              Export
            </ActionButton>
            <ActionButton
              onClick={onAdd}
              icon={<Plus size={16} />}
              tone="solid"
            >
              Add
            </ActionButton>
          </div>
        </div>

        <div className="pb-4">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/45"
              />
              <input
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search by title or author..."
                className={cn(
                  "h-11 w-full rounded-xl border border-ink/12 bg-paper/70 pl-10 pr-4 text-sm text-ink shadow-card",
                  "placeholder:text-ink/45",
                  "focus:border-ink/25 focus:bg-paper/85 focus:shadow-ring",
                )}
              />
            </div>

            <button
              onClick={onOpenFilters}
              className={cn(
                "inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-ink/12 bg-paper/70 px-3 text-sm font-medium text-ink shadow-card transition-colors",
                "hover:border-ink/20 hover:bg-paper/85",
                "sm:hidden",
              )}
              aria-label="Open filters"
            >
              <SlidersHorizontal size={16} />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2 sm:hidden">
            <ActionButton onClick={onImportClick} icon={<Upload size={16} />}>
              Import
            </ActionButton>
            <ActionButton onClick={onExport} icon={<Download size={16} />}>
              Export
            </ActionButton>
            <ActionButton
              onClick={onAdd}
              icon={<Plus size={16} />}
              tone="solid"
            >
              Add
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  onClick,
  icon,
  children,
  tone = "ghost",
}: {
  onClick: () => void;
  icon: ReactNode;
  children: ReactNode;
  tone?: "ghost" | "solid";
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium tracking-wide transition-colors",
        tone === "ghost" &&
          "border-ink/12 bg-paper/70 text-ink shadow-card hover:border-ink/20 hover:bg-paper/85",
        tone === "solid" &&
          "border-ink bg-ink text-paper shadow-card hover:bg-ink/90",
      )}
      type="button"
    >
      {icon}
      {children}
    </button>
  );
}
