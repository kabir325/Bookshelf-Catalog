import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import RatingStars from "@/components/RatingStars";
import TagPill from "@/components/TagPill";
import { useBooksStore } from "@/store/booksStore";
import { cn } from "@/lib/utils";

export default function BookDetail() {
  const navigate = useNavigate();
  const { bookId } = useParams();
  const { books, removeBook, upsertBook } = useBooksStore();

  const book = useMemo(
    () => books.find((b) => b.id === bookId),
    [books, bookId],
  );

  const [notesDraft, setNotesDraft] = useState(book?.notes ?? "");

  if (!book) {
    return (
      <div className="min-h-dvh">
        <div className="container py-10">
          <div className="rounded-xl border border-ink/10 bg-paper/60 p-8 shadow-card">
            <div className="font-display text-lg font-semibold text-ink">
              Book not found
            </div>
            <div className="mt-2 text-sm text-ink/65">
              This entry may have been deleted or imported incorrectly.
            </div>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-ink/12 bg-paper/70 px-4 py-2 text-sm font-medium text-ink shadow-card transition-colors hover:bg-paper/85"
            >
              <ArrowLeft size={16} />
              Back to library
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <div className="container py-8">
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-ink/12 bg-paper/70 px-4 py-2 text-sm font-medium text-ink shadow-card transition-colors hover:bg-paper/85"
            type="button"
          >
            <ArrowLeft size={16} />
            Back
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/edit/${book.id}`)}
              className="inline-flex items-center gap-2 rounded-xl border border-sage/35 bg-sage/10 px-4 py-2 text-sm font-medium text-sage shadow-card transition-colors hover:bg-sage/15"
              type="button"
            >
              <Pencil size={16} />
              Edit
            </button>
            <button
              onClick={() => {
                removeBook(book.id);
                navigate("/");
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-ink/12 bg-paper/70 px-4 py-2 text-sm font-medium text-ink shadow-card transition-colors hover:bg-paper/85"
              type="button"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[360px,1fr]">
          <div className="rounded-2xl border border-ink/10 bg-paper/60 p-5 shadow-card">
            <div className="overflow-hidden rounded-xl border border-ink/10 bg-paper">
              <div className="aspect-[2/3] w-full bg-gradient-to-b from-sand/12 to-sage/10">
                {book.coverImage ? (
                  <img
                    src={book.coverImage}
                    alt={`${book.title} cover`}
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
            </div>

            <div className="mt-5">
              <div className="font-display text-2xl font-semibold tracking-tight text-ink">
                {book.title}
              </div>
              <div className="mt-1 text-sm tracking-wide text-ink/65">
                {book.author}
              </div>
              <RatingStars value={book.rating} size="md" className="mt-3" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
              <Meta label="Status" value={book.status} />
              <Meta label="Finished" value={book.dateFinished ?? "—"} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {book.tags.map((t) => (
                <TagPill key={t} label={t} tone="sand" />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-ink/10 bg-paper/60 p-6 shadow-card">
              <div className="font-display text-lg font-semibold tracking-tight text-ink">
                Notes
              </div>
              <div className="mt-1 text-sm text-ink/65">
                Personal highlights, thoughts, or quotes.
              </div>
              <textarea
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                onBlur={() => {
                  if ((book.notes ?? "") === notesDraft) return;
                  upsertBook({ ...book, notes: notesDraft });
                }}
                placeholder="Write something you’d like to remember..."
                className={cn(
                  "mt-4 min-h-[240px] w-full rounded-xl border border-ink/12 bg-paper/75 p-4 text-sm text-ink shadow-card",
                  "placeholder:text-ink/45",
                  "focus:border-ink/25 focus:bg-paper/90 focus:shadow-ring",
                )}
              />
            </div>

            <div className="rounded-2xl border border-ink/10 bg-paper/55 p-6 shadow-card">
              <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
                Tip
              </div>
              <div className="mt-2 text-sm text-ink/70">
                Use Import/Export on the library page to keep backups of your catalog.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-ink/10 bg-paper/70 p-3 shadow-card">
      <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/55">
        {label}
      </div>
      <div className="mt-1 truncate text-sm font-semibold text-ink">{value}</div>
    </div>
  );
}

