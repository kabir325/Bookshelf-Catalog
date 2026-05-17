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

type BooksStore = {
  books: Book[];
  upsertBook: (book: Book) => void;
  removeBook: (bookId: string) => void;
  importBooks: (books: Book[]) => void;
  resetToSeed: () => void;
};

export const useBooksStore = create<BooksStore>((set) => ({
  books: initialBooks(),
  upsertBook: (book) =>
    set((state) => {
      const next = state.books.some((b) => b.id === book.id)
        ? state.books.map((b) => (b.id === book.id ? book : b))
        : [book, ...state.books];
      persistBooks(next);
      return { books: next };
    }),
  removeBook: (bookId) =>
    set((state) => {
      const next = state.books.filter((b) => b.id !== bookId);
      persistBooks(next);
      return { books: next };
    }),
  importBooks: (books) =>
    set(() => {
      persistBooks(books);
      return { books };
    }),
  resetToSeed: () =>
    set(() => {
      const next = seedBooks as Book[];
      persistBooks(next);
      return { books: next };
    }),
}));

