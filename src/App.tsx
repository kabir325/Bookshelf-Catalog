import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import BookDetail from "@/pages/BookDetail";
import BookForm from "@/pages/BookForm";
import { useBooksStore } from "@/store/booksStore";

export default function App() {
  const hydrate = useBooksStore((s) => s.hydrate);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book/:bookId" element={<BookDetail />} />
        <Route path="/add" element={<BookForm />} />
        <Route path="/edit/:bookId" element={<BookForm />} />
        <Route
          path="*"
          element={
            <div className="container py-16">
              <div className="rounded-2xl border border-ink/10 bg-paper/60 p-8 text-center shadow-card">
                <div className="font-display text-xl font-semibold text-ink">
                  Page not found
                </div>
                <div className="mt-2 text-sm text-ink/65">
                  The page you’re looking for doesn’t exist.
                </div>
                <a
                  href="/"
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-xl border border-ink/12 bg-paper/70 px-5 text-sm font-medium text-ink shadow-card transition-colors hover:bg-paper/85"
                >
                  Go home
                </a>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
