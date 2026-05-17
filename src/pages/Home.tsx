import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookCard from "@/components/BookCard";
import FilterPanel, { type SortKey } from "@/components/FilterPanel";
import StatsStrip from "@/components/StatsStrip";
import TopBar from "@/components/TopBar";
import { useBooksStore } from "@/store/booksStore";
import type { Book } from "@/types/books";
import { cn } from "@/lib/utils";

export default function Home() {
  const navigate = useNavigate();
  const { books, importBooks } = useBooksStore();

  const importInputRef = useRef<HTMLInputElement | null>(null);

  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState<SortKey>("recent");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const tags = useMemo(() => {
    const map = new Map<string, number>();
    for (const book of books) {
      for (const tag of book.tags) {
        map.set(tag, (map.get(tag) ?? 0) + 1);
      }
    }
    return [...map.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([label]) => label);
  }, [books]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const hasTags = selectedTags.size > 0;

    const list = books.filter((b) => {
      const matchesQuery =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q);
      if (!matchesQuery) return false;
      if (b.rating < minRating) return false;
      if (hasTags) {
        const match = b.tags.some((t) => selectedTags.has(t));
        if (!match) return false;
      }
      return true;
    });

    const byDate = (value?: string) => (value ? Date.parse(value) : 0);

    const sorted = [...list].sort((a, b) => {
      if (sort === "recent") return byDate(b.dateFinished) - byDate(a.dateFinished);
      if (sort === "rating") return b.rating - a.rating || a.title.localeCompare(b.title);
      if (sort === "author") return a.author.localeCompare(b.author) || a.title.localeCompare(b.title);
      return a.title.localeCompare(b.title) || a.author.localeCompare(b.author);
    });

    return sorted;
  }, [books, query, selectedTags, minRating, sort]);

  const avgRating = useMemo(() => {
    if (!books.length) return 0;
    const sum = books.reduce((acc, b) => acc + b.rating, 0);
    return sum / books.length;
  }, [books]);

  function toggleTag(tag: string) {
    setSelectedTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) next.delete(tag);
      else next.add(tag);
      return next;
    });
  }

  function clearFilters() {
    setSelectedTags(new Set());
    setMinRating(0);
    setSort("recent");
  }

  function handleExport() {
    const payload = JSON.stringify(books, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bookshelf.catalog.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  async function handleImportFile(file: File) {
    const text = await file.text();
    const parsed = JSON.parse(text) as unknown;
    if (!Array.isArray(parsed)) throw new Error("Invalid file");
    importBooks(parsed as Book[]);
  }

  function handleImportClick() {
    importInputRef.current?.click();
  }

  return (
    <div className="min-h-dvh text-ink">
      <TopBar
        query={query}
        onQueryChange={setQuery}
        onOpenFilters={() => setMobileFiltersOpen(true)}
        onAdd={() => navigate("/add")}
        onExport={handleExport}
        onImportClick={handleImportClick}
      />

      <input
        ref={importInputRef}
        type="file"
        accept="application/json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          handleImportFile(file).catch(() => undefined);
          e.target.value = "";
        }}
      />

      <main className="container py-8">
        <StatsStrip total={books.length} avgRating={avgRating} className="mb-6" />

        <div className="grid gap-6 lg:grid-cols-[320px,1fr]">
          <div className="hidden lg:block">
            <FilterPanel
              tags={tags}
              selectedTags={selectedTags}
              minRating={minRating}
              sort={sort}
              onToggleTag={toggleTag}
              onMinRatingChange={setMinRating}
              onSortChange={setSort}
              onClear={clearFilters}
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-3">
              <div className="text-sm tracking-wide text-ink/70">
                Showing <span className="font-semibold text-ink">{filtered.length}</span>{" "}
                of <span className="font-semibold text-ink">{books.length}</span>
              </div>
            </div>

            <div
              className={cn(
                "mt-4 grid gap-4",
                "grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5",
              )}
            >
              {filtered.map((book, idx) => (
                <div
                  key={book.id}
                  className="animate-[fadeInUp_600ms_ease_forwards] opacity-0"
                  style={{ animationDelay: `${Math.min(idx * 40, 320)}ms` }}
                >
                  <BookCard book={book} priority={idx < 4} />
                </div>
              ))}
            </div>

            {!filtered.length ? (
              <div className="mt-10 rounded-xl border border-ink/10 bg-paper/50 p-8 text-center shadow-card">
                <div className="font-display text-lg font-semibold text-ink">
                  No matches found
                </div>
                <div className="mt-2 text-sm text-ink/65">
                  Try clearing filters or searching a different title.
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </main>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/35 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-2xl border border-ink/10 bg-paper/80 p-4 shadow-lift">
            <FilterPanel
              title="Filters"
              tags={tags}
              selectedTags={selectedTags}
              minRating={minRating}
              sort={sort}
              onToggleTag={toggleTag}
              onMinRatingChange={setMinRating}
              onSortChange={setSort}
              onClear={clearFilters}
              onClose={() => setMobileFiltersOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
