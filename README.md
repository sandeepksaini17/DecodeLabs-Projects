# DecodeLabs-Projects

# Chapters — Full Stack Development Internship (DecodeLabs, 2026)

A three-part project series building the same product — **Chapters**, a
reading tracker — one architectural layer at a time. Each project is a
standalone, runnable deliverable; together they trace a complete full-stack
path from static UI to a persistent, relational backend.

| # | Project | Focus | Stack |
|---|---------|-------|-------|
| 1 | [Responsive Frontend Interface](./project-1-responsive-frontend) | Semantic HTML, responsive CSS, vanilla JS interactivity | HTML5, CSS Grid/Flexbox, JavaScript |
| 2 | [Backend API Development](./project-2-backend-api) | RESTful endpoints, validation, HTTP status codes | Node.js, Express |
| 3 | [Database Integration](./project-3-database-integration) | Schema design, CRUD, keys & constraints, SQL injection defense | Node.js, Express, SQLite (`node:sqlite`) |

## Project 1 — Responsive Frontend Interface

A mobile-first reading tracker UI: add books, filter by status, track
progress — built with plain HTML/CSS/JS (no frameworks), CSS Grid for macro
layout, Flexbox for components, fluid type via `clamp()`, and breakpoints at
768px (tablet) and 1024px (desktop).

```bash
cd project-1-responsive-frontend
# open index.html directly in a browser — no build step needed
```

## Project 2 — Backend API Development

A REST API for the same `books` resource: noun-based routes, input
validation, a consistent error envelope, and the full HTTP status
vocabulary (`200/201/204/400/404/500`). State is in-memory — this project is
about the API contract, not persistence.

```bash
cd project-2-backend-api
npm install
npm start        # http://localhost:3000
```

See [project-2-backend-api/README.md](./project-2-backend-api/README.md) for
the full endpoint reference and example requests.

## Project 3 — Database Integration

Project 2's API rebuilt on a real SQLite database: a designed schema with
primary/foreign keys, `UNIQUE`/`NOT NULL`/`CHECK` constraints, a one-to-many
relationship (`readers` → `books`) and a many-to-many relationship (`books`
↔ `tags` via a junction table) — all queried with parameterized SQL to
prevent injection.

```bash
cd project-3-database-integration
npm install
npm run seed      # populate sample data
npm start         # http://localhost:3000
```

See [project-3-database-integration/README.md](./project-3-database-integration/README.md)
for the schema diagram, full endpoint reference, and example requests.

## Why three separate projects instead of one

Each stage is deliberately runnable on its own so the architectural
boundary is visible: swapping Project 2's in-memory store for Project 3's
SQLite database required touching **zero** route or controller code — only
the data-access layer changed. That separation is the actual lesson of the
series.

## Author

Built as part of the DecodeLabs Full Stack Development Internship, Batch
2026.

- 🌐 [decodelabs.tech](https://www.decodelabs.tech)
- ✉️ decodelabs.tech@gmail.com
- 📍 Greater Lucknow, India
# DecodeLabs-Projects
