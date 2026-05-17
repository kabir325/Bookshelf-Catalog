import { create } from "zustand";
import seedBooks from "@/data/books.seed.json";
import type { Book } from "@/types/books";

const STORAGE_KEY = "bookshelf.catalog.v1";

function safeParseBooks(value: string | null): Book[] | null {
  if (!value) return null;
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return null;
    return parsed as Book[];
  } catch {
    return null;
  }
}

function persistBooks(books: Book[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function initialBooks(): Book[] {
  const fromStorage = safeParseBooks(localStorage.getItem(STORAGE_KEY));
  if (fromStorage && fromStorage.length > 0) return fromStorage;
  return seedBooks as Book[];
}

function normalizedBooksJson(books: Book[]): string {
  const normalized = books
    .slice()
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((b) => ({ ...b, tags: [...b.tags].sort() }));
  return JSON.stringify(normalized);
}

async function fetchBooksFromServer(): Promise<
  { books: Book[]; source: "db" | "seed" | "unknown" } | null
> {
  try {
    const res = await fetch("/api/books", {
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    const sourceHeader = res.headers.get("x-books-source");
    const source =
      sourceHeader === "db" || sourceHeader === "seed" ? sourceHeader : "unknown";
    const data = (await res.json()) as unknown;
    if (!Array.isArray(data)) return null;
    return { books: data as Book[], source };
  } catch {
    return null;
  }
}

async function saveBooksToServer(books: Book[]): Promise<boolean> {
  try {
    const res = await fetch("/api/books", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(books),
    });
    return res.ok;
  } catch {
    return false;
  }
}

type BooksStore = {
  books: Book[];
  hydrate: () => Promise<void>;
  upsertBook: (book: Book) => void;
  removeBook: (bookId: string) => void;
  importBooks: (books: Book[]) => void;
  resetToSeed: () => void;
};

export const useBooksStore = create<BooksStore>((set) => ({
  books: initialBooks(),
  hydrate: async () => {
    const local = safeParseBooks(localStorage.getItem(STORAGE_KEY));
    const remote = await fetchBooksFromServer();
    if (!remote) return;

    if (
      remote.source === "seed" &&
      local &&
      normalizedBooksJson(local) !== normalizedBooksJson(remote.books)
    ) {
      persistBooks(local);
      set({ books: local });
      void saveBooksToServer(local);
      return;
    }

    persistBooks(remote.books);
    set({ books: remote.books });
  },
  upsertBook: (book) =>
    set((state) => {
      const next = state.books.some((b) => b.id === book.id)
        ? state.books.map((b) => (b.id === book.id ? book : b))
        : [book, ...state.books];
      persistBooks(next);
      void saveBooksToServer(next);
      return { books: next };
    }),
  removeBook: (bookId) =>
    set((state) => {
      const next = state.books.filter((b) => b.id !== bookId);
      persistBooks(next);
      void saveBooksToServer(next);
      return { books: next };
    }),
  importBooks: (books) =>
    set(() => {
      persistBooks(books);
      void saveBooksToServer(books);
      return { books };
    }),
  resetToSeed: () =>
    set(() => {
      const next = seedBooks as Book[];
      persistBooks(next);
      void saveBooksToServer(next);
      return { books: next };
    }),
}));
