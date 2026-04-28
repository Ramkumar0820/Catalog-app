# Dynamic Multi-Category Catalog

A responsive product catalog application built with Next.js 16 and Tailwind CSS.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Write-Up

### Technologies Used

| Technology | Purpose |
|---|---|
| **Next.js 16** | Framework — file-based routing, SSG via `generateStaticParams`, Turbopack dev server, image optimization |
| **TypeScript** | Type-safe data modeling (`CatalogItem`, `ItemProp` types) |
| **Tailwind CSS** | Utility-first styling for responsive grid layouts |
| **Next/Image** | Automatic WebP conversion, lazy-loading, and size optimization for product images |

### Time to Complete

~3 hours 45 minutes, broken down as:
- 30 min — Initial setup
- 15 min — Design direction, color system, typography decisions  
- 30 min — Data layer (`lib/data.ts`: types, helpers, slug generation)  
- 60 min — Home page (category sections, item grid, animations)  
- 60 min — Item detail page (dynamic `itemprops` rendering, related items, breadcrumb nav)  
- 30 min — CSS polish (hover effects, image zoom, scroll-bar, stagger animations)

### Key Highlights

- Dynamic rendering based on JSON (no hardcoded fields)
- Scalable structure supporting new categories without code changes
- Static site generation for performance
- Clean and responsive UI across devices

### Approach & Architecture

**Design Direction** — I chose an *editorial/magazine* aesthetic: a warm off-white paper background (`#f5f2ec`), near-black ink (`#0d0d0d`), and a bold orange-red accent (`#e84c1e`). The `Inter` display font gives large, impactful category headings. This keeps the UI distinctive without being distracting — the products remain the hero.

**Routing Strategy** — Next.js App Router with two routes:
- `/` — Home page, Server Component, reads all data at build time
- `/item/[slug]` — Dynamic route, `generateStaticParams()` pre-renders every item page at build time (zero runtime data fetching needed)

**Slug Generation** — Item names are lowercased, spaces replaced with hyphens, and URL-encoded. This is deterministic and collision-free across the dataset.

**Dynamic `itemprops` Rendering** — The detail page dynamically iterates over `itemprops`, rendering each attribute without any category-specific logic, rendering each label/value pair. No category-specific branching is needed — the data structure itself drives the UI. Adding new categories or new properties to existing ones requires zero code changes.

**Responsiveness** — The home grid uses Tailwind's responsive prefixes (`grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5`). The detail page switches from single-column on mobile to a two-column split on `lg`. The `clamp()` CSS function handles fluid typography for the item title.

**Category Segregation** — Each category gets its own labeled section with a unique accent color, icon, and item count. A category metadata map (`categoryMeta`) decouples display concerns from data concerns — new categories only need an entry in that map.

**Performance** — All pages are statically generated. `next/image` handles WebP conversion and lazy-loading. Remote images from multiple CDNs are allowed via `next.config.js` wildcard pattern.

### Extensibility

The application is designed to be data-driven. Adding a new category or property requires only updating the JSON data, with no changes to the UI logic.
