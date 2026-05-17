## 1. Product Overview
A personal “read books” catalog that showcases your library with cover images in a refined, editorial layout.
- Purpose: quickly browse, search, and revisit what you’ve read, with rich cover-first presentation
- Value: turns a simple list into a beautiful, shareable, always-updated bookshelf

## 2. Core Features

### 2.1 User Roles (if applicable)
Single user (you). No authentication in MVP.

### 2.2 Feature Module
1. **Library**: cover grid, filtering, search, sort, quick stats
2. **Book Detail**: full metadata, tags, notes, rating, reading dates
3. **Add / Edit**: create and update entries, attach cover image (local asset path or URL)

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Library | Header / Nav | Brand title, global search, view toggles (grid/list), “Add book” action |
| Library | Book Grid | Responsive cover grid with hover reveal (title/author), keyboard focus states |
| Library | Filters | Filter by status (Read), rating, tags/genres; sort by date finished, title, author |
| Library | Stats Strip | Total books, average rating, top genres/tags, reading streak (optional) |
| Book Detail | Hero | Large cover, title/author, rating, dates; accent color chips for tags |
| Book Detail | Metadata | Pages, publisher, year, ISBN (optional), format; external links (optional) |
| Book Detail | Notes | Personal notes/highlights; editable text area with autosave |
| Add / Edit | Form | Title/author required; cover image via upload or URL; tags; rating; dates; notes |
| Add / Edit | Import/Export | Export catalog to JSON; import JSON to restore/migrate (local-only) |

## 3. Core Process
Primary flow: browse → search/filter → open a book → edit notes; secondary flow: add a new book with a cover.

```mermaid
flowchart TD
  A["Open Library"] --> B["Browse Cover Grid"]
  B --> C["Search / Filter / Sort"]
  C --> D["Open Book Detail"]
  D --> E["Edit Rating / Tags / Notes"]
  E --> F["Autosave Locally"]
  B --> G["Add Book"]
  G --> H["Enter Metadata + Cover"]
  H --> F
  B --> I["Export / Import JSON"]
  I --> F
```

## 4. User Interface Design

### 4.1 Design Style
- Aesthetic direction: modern editorial “library catalog” with warm paper background and carved, tactile cards
- Primary palette (provided):
  - Background: #EDE9E6
  - Accent Sand: #C9996B
  - Ink Brown: #5C4F4A
  - Sage: #5C766D
- Typography:
  - Headings: high-contrast editorial serif (e.g., Fraunces or a comparable display serif)
  - Body/UI: refined sans with generous tracking (avoid default system look)
- Layout:
  - Desktop-first, dense-but-breathable grid, with strong rhythm and generous negative space
  - Sticky top bar; filters in a left rail (desktop) and a sheet/drawer (mobile)
- Motion:
  - Subtle page-load stagger on book cards
  - Hover elevation + “info veil” reveal on covers; reduced motion support
- Components:
  - Cards with soft shadows and thin borders in Ink Brown at low opacity
  - Buttons in Ink Brown with Sand hover, secondary buttons in Sage outline

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Library | Top Bar | Title mark, search input, add button, view toggle; subtle bottom border |
| Library | Grid Cards | Cover image with aspect-ratio lock, title/author overlay on hover/focus |
| Library | Filters | Chip group for tags, select for sort, sliders/toggles for rating/status |
| Book Detail | Detail Layout | Two-column: cover + metadata; notes section with rich spacing and dividers |
| Add / Edit | Form | Step-like grouping, inline validation, cover preview, clear save affordance |

### 4.3 Responsiveness
- Desktop-first with a 12-column grid; collapse filters into a drawer on small screens
- Touch targets ≥ 44px; cover cards remain tappable with clear focus/active states
- Images lazy-loaded; preserve aspect ratio to prevent layout shift
