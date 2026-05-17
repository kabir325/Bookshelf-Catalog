import { Link } from "react-router-dom";
import type { Book } from "@/types/books";
import RatingStars from "@/components/RatingStars";
import { cn } from "@/lib/utils";

export default function BookCard({
  book,
  priority = false,
}: {
  book: Book;
  priority?: boolean;
}) {
  return (
    <Link
      to={`/book/${book.id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-paper/60 shadow-card transition-all",
        "hover:-translate-y-1 hover:border-ink/20 hover:bg-paper/80 hover:shadow-lift",
        "focus-visible:shadow-ring",
      )}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-gradient-to-b from-sand/12 to-sage/10">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={`${book.title} cover`}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full items-end p-4">
            <div className="text-sm font-semibold tracking-wide text-ink/80">
              {book.title}
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/65 via-ink/0 to-ink/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <div className="text-sm font-semibold text-paper">{book.title}</div>
          <div className="mt-0.5 text-xs tracking-wide text-paper/85">
            {book.author}
          </div>
          <RatingStars value={book.rating} className="mt-2" />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-ink">
            {book.title}
          </div>
          <div className="truncate text-xs tracking-wide text-ink/70">
            {book.author}
          </div>
        </div>
        <RatingStars value={book.rating} />
      </div>
    </Link>
  );
}

