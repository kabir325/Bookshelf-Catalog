## 1. Architecture Design

```mermaid
flowchart LR
  A["UI (React)"] --> B["State (Zustand)"]
  A --> C["Routing (react-router)"]
  B --> D["Persistence (LocalStorage)"]
  A --> E["Assets (Local cover images)"]
  A --> F["Import/Export (JSON file)"]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + Vite
- Initialization Tool: vite-init (react-ts template)
- Backend: None (local-only MVP)
- Data Storage: LocalStorage for user edits; seed catalog data from a local JSON file in the repo
- Images: Static assets under `src/assets/books/` (recommended) or user-provided URL for covers

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Library grid with search, filters, stats |
| /book/:bookId | Book detail view (deep-linkable) |
| /add | Add a new book entry |
| /edit/:bookId | Edit an existing book entry |

## 4. API Definitions (if backend exists)
No backend in MVP. All reads/writes occur locally.

## 5. Server Architecture Diagram (if backend exists)
Not applicable.

## 6. Data Model (if applicable)

### 6.1 Data Model Definition

```mermaid
erDiagram
  BOOK {
    string id
    string title
    string author
    string coverImage
    string coverSource
    int rating
    string status
    string dateStarted
    string dateFinished
    string notes
  }
  TAG {
    string id
    string label
  }
  BOOK_TAG {
    string bookId
    string tagId
  }
  BOOK ||--o{ BOOK_TAG : "has"
  TAG ||--o{ BOOK_TAG : "includes"
```

### 6.2 Data Definition Language
No database in MVP.

### Frontend Data Types (TypeScript)

```ts
export type BookStatus = "read" | "reading" | "planned";

export type Book = {
  id: string;
  title: string;
  author: string;
  coverImage: string;
  coverSource: "asset" | "url";
  rating: 0 | 1 | 2 | 3 | 4 | 5;
  status: BookStatus;
  dateStarted?: string;
  dateFinished?: string;
  notes?: string;
  tags: string[];
};
```

## 7. Key Implementation Notes
- Catalog seed data: `src/data/books.seed.json`
- User edits override seed via LocalStorage key `bookshelf.catalog.v1`
- Import/Export: download JSON for backup; import validates schema and merges/replaces based on user choice
- Images:
  - Asset mode: place files in `src/assets/books/` and reference via import map
  - URL mode: store remote URL; show a safe fallback placeholder on error
- Accessibility: keyboard navigation for grid, focus rings, ARIA labels for icon buttons, reduced-motion preference
