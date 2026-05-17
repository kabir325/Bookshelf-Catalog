import { ArrowLeft, ImagePlus, Save } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import RatingStars from "@/components/RatingStars";
import { Field, Section, TwoCol, inputClass } from "@/components/FormPrimitives";
import { cn } from "@/lib/utils";
import { useBooksStore } from "@/store/booksStore";
import type { Book, BookStatus } from "@/types/books";
import { makeBookId, readAsDataUrl } from "@/utils/books";

type FormState = {
  title: string;
  author: string;
  coverImage: string;
  rating: 0 | 1 | 2 | 3 | 4 | 5;
  status: BookStatus;
  dateStarted: string;
  dateFinished: string;
  tags: string;
  notes: string;
};

export default function BookForm() {
  const navigate = useNavigate();
  const { bookId } = useParams();
  const isEdit = Boolean(bookId);

  const { books, upsertBook } = useBooksStore();
  const book = useMemo(
    () => books.find((b) => b.id === bookId),
    [books, bookId],
  );

  const fileRef = useRef<HTMLInputElement | null>(null);

  const [savingError, setSavingError] = useState<string | null>(null);
  const [state, setState] = useState<FormState>(() => ({
    title: book?.title ?? "",
    author: book?.author ?? "",
    coverImage: book?.coverImage ?? "",
    rating: book?.rating ?? 0,
    status: book?.status ?? "read",
    dateStarted: book?.dateStarted ?? "",
    dateFinished: book?.dateFinished ?? "",
    tags: (book?.tags ?? []).join(", "),
    notes: book?.notes ?? "",
  }));

  useEffect(() => {
    if (!book && isEdit) return;
    setState({
      title: book?.title ?? "",
      author: book?.author ?? "",
      coverImage: book?.coverImage ?? "",
      rating: book?.rating ?? 0,
      status: book?.status ?? "read",
      dateStarted: book?.dateStarted ?? "",
      dateFinished: book?.dateFinished ?? "",
      tags: (book?.tags ?? []).join(", "),
      notes: book?.notes ?? "",
    });
  }, [book, isEdit]);

  const previewRating = state.rating;

  async function handleFile(file: File) {
    const dataUrl = await readAsDataUrl(file);
    setState((s) => ({ ...s, coverImage: dataUrl }));
  }

  function handleSave() {
    setSavingError(null);

    const title = state.title.trim();
    const author = state.author.trim();
    if (!title || !author) {
      setSavingError("Title and author are required.");
      return;
    }

    const tags = state.tags
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 20);

    const next: Book = {
      id: book?.id ?? makeBookId(title),
      title,
      author,
      coverImage: state.coverImage.trim(),
      rating: state.rating,
      status: state.status,
      dateStarted: state.dateStarted || undefined,
      dateFinished: state.dateFinished || undefined,
      notes: state.notes || undefined,
      tags,
    };

    upsertBook(next);
    navigate(`/book/${next.id}`);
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

          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl border border-ink bg-ink px-4 py-2 text-sm font-medium text-paper shadow-card transition-colors hover:bg-ink/90"
            type="button"
          >
            <Save size={16} />
            Save
          </button>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-[360px,1fr]">
          <div className="rounded-2xl border border-ink/10 bg-paper/60 p-5 shadow-card">
            <div className="font-display text-lg font-semibold tracking-tight text-ink">
              {isEdit ? "Edit book" : "Add a book"}
            </div>
            <div className="mt-1 text-sm text-ink/65">
              Covers can be a URL or a file upload saved locally.
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-ink/10 bg-paper">
              <div className="aspect-[2/3] w-full bg-gradient-to-b from-sand/12 to-sage/10">
                {state.coverImage ? (
                  <img
                    src={state.coverImage}
                    alt="Cover preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-ink/55">
                    <ImagePlus size={22} />
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={() => fileRef.current?.click()}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-ink/12 bg-paper/70 px-4 text-sm font-medium text-ink shadow-card transition-colors hover:bg-paper/85"
                type="button"
              >
                <ImagePlus size={16} />
                Upload
              </button>
              <button
                onClick={() => setState((s) => ({ ...s, coverImage: "" }))}
                className="inline-flex h-10 items-center justify-center rounded-xl border border-ink/12 bg-paper/70 px-4 text-sm font-medium text-ink shadow-card transition-colors hover:bg-paper/85"
                type="button"
              >
                Clear
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                handleFile(file).catch(() => undefined);
                e.target.value = "";
              }}
            />

            <label className="mt-4 block text-xs font-medium tracking-wide text-ink/70">
              Cover URL
            </label>
            <input
              value={state.coverImage}
              onChange={(e) => setState((s) => ({ ...s, coverImage: e.target.value }))}
              placeholder="https://..."
              className={cn(
                "mt-2 h-11 w-full rounded-xl border border-ink/12 bg-paper/75 px-3 text-sm text-ink shadow-card",
                "placeholder:text-ink/45",
                "focus:border-ink/25 focus:bg-paper/90 focus:shadow-ring",
              )}
            />

            <div className="mt-6 rounded-xl border border-ink/10 bg-paper/70 p-4 shadow-card">
              <div className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/60">
                Preview
              </div>
              <div className="mt-2 text-sm font-semibold text-ink">
                {state.title.trim() || "Untitled"}
              </div>
              <div className="mt-0.5 text-xs tracking-wide text-ink/65">
                {state.author.trim() || "Unknown author"}
              </div>
              <RatingStars value={previewRating} className="mt-2" />
            </div>
          </div>

          <div className="space-y-6">
            {savingError ? (
              <div className="rounded-xl border border-sand/40 bg-sand/10 p-4 text-sm font-medium text-ink">
                {savingError}
              </div>
            ) : null}

            <Section title="Details">
              <TwoCol>
                <Field label="Title">
                  <input
                    value={state.title}
                    onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))}
                    className={inputClass}
                  />
                </Field>
                <Field label="Author">
                  <input
                    value={state.author}
                    onChange={(e) => setState((s) => ({ ...s, author: e.target.value }))}
                    className={inputClass}
                  />
                </Field>
              </TwoCol>

              <TwoCol>
                <Field label="Status">
                  <select
                    value={state.status}
                    onChange={(e) =>
                      setState((s) => ({ ...s, status: e.target.value as BookStatus }))
                    }
                    className={inputClass}
                  >
                    <option value="read">Read</option>
                    <option value="reading">Reading</option>
                    <option value="planned">Planned</option>
                  </select>
                </Field>
                <Field label="Rating">
                  <select
                    value={state.rating}
                    onChange={(e) =>
                      setState((s) => ({ ...s, rating: Number(e.target.value) as FormState["rating"] }))
                    }
                    className={inputClass}
                  >
                    <option value={0}>0</option>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                  </select>
                </Field>
              </TwoCol>

              <TwoCol>
                <Field label="Date started">
                  <input
                    type="date"
                    value={state.dateStarted}
                    onChange={(e) => setState((s) => ({ ...s, dateStarted: e.target.value }))}
                    className={inputClass}
                  />
                </Field>
                <Field label="Date finished">
                  <input
                    type="date"
                    value={state.dateFinished}
                    onChange={(e) => setState((s) => ({ ...s, dateFinished: e.target.value }))}
                    className={inputClass}
                  />
                </Field>
              </TwoCol>

              <Field label="Tags (comma-separated)">
                <input
                  value={state.tags}
                  onChange={(e) => setState((s) => ({ ...s, tags: e.target.value }))}
                  placeholder="Classics, Philosophy, Fantasy"
                  className={inputClass}
                />
              </Field>
            </Section>

            <Section title="Notes">
              <textarea
                value={state.notes}
                onChange={(e) => setState((s) => ({ ...s, notes: e.target.value }))}
                className={cn(inputClass, "min-h-[220px] resize-y p-4")}
                placeholder="What did you learn? Favorite lines? How did it feel?"
              />
            </Section>
          </div>
        </div>
      </div>
    </div>
  );
}
