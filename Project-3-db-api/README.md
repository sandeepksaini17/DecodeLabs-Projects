# Chapters DB API

Project 3: Database Integration — a real, persistent **SQLite** database wired
into a REST API, replacing Project 2's in-memory store.

Uses Node's built-in `node:sqlite` (Node 22+) as a **native driver** — raw,
parameterized SQL, no ORM, so the queries themselves stay visible and
auditable, per "Evaluating Native Drivers Against ORMs."

## Run it

```bash
npm install
npm run seed     # populates 2 readers, 3 books, 3 tags
npm start
```

Server runs at `http://localhost:3000`. The database file lives at
`data/chapters.db` and is created automatically on first run.

## Pillar 1 — The Blueprint: schema

```
readers                    books                       tags
┌────┬──────┬───────┐      ┌────┬───────┬────────┬──────────┬───────────┐      ┌────┬──────┐
│ id │ name │ email │      │ id │ title │ author │ status   │ reader_id │      │ id │ name │
│ PK │ NOT  │ UNIQUE│◄─────┤    │       │        │ CHECK    │ FK        │      │ PK │ UNIQUE│
│    │ NULL │ NOT   │  1:M │    │       │        │ progress │           │      │    │       │
│    │      │ NULL  │      │    │       │        │ CHECK    │           │      │    │       │
└────┴──────┴───────┘      └────┴───────┴────────┴──────────┴───────────┘      └────┴──────┘
                                   ▲                                                  ▲
                                   │              book_tags (junction, M:M)           │
                                   └───────────── book_id, tag_id (composite PK) ─────┘
```

- **One-to-many**: a reader has many books (`books.reader_id` → `readers.id`).
- **Many-to-many**: a book can have many tags and a tag can apply to many
  books, resolved through the `book_tags` junction table.
- **Constraints**: `NOT NULL`, `UNIQUE` (reader email, tag name), `CHECK`
  (`status` enum, `progress` range), `FOREIGN KEY ... ON DELETE
  CASCADE/SET NULL` — enforced by SQLite itself, not just application code.

Full DDL: [`src/db/schema.sql`](src/db/schema.sql).

## Pillar 2 — The Bridge: connection layer

`src/db/connection.js` opens the database and applies the schema on every
boot (idempotent via `IF NOT EXISTS`). `src/db/readersRepo.js` and
`booksRepo.js` are the only files that touch SQL directly — every other
layer (controllers, routes) talks to plain JS objects.

## Pillar 3 — The Action: CRUD ↔ REST ↔ SQL

| CRUD   | HTTP              | SQL      |
|--------|-------------------|----------|
| Create | `POST`            | `INSERT` |
| Read   | `GET`             | `SELECT` |
| Update | `PUT`             | `UPDATE` |
| Delete | `DELETE`          | `DELETE` |

### Endpoints

| Method | Endpoint                     | Description                              |
|--------|-------------------------------|-------------------------------------------|
| GET    | `/api/health`                 | Liveness check                            |
| GET    | `/api/readers`                | List readers                              |
| GET    | `/api/readers/:id`            | Get a reader + their books (1:M join)     |
| POST   | `/api/readers`                | Create a reader                           |
| PUT    | `/api/readers/:id`            | Update a reader                           |
| DELETE | `/api/readers/:id`            | Delete a reader (their books' `reader_id` → NULL) |
| GET    | `/api/books`                  | List books (`?status=`, `?reader_id=`)    |
| GET    | `/api/books/:id`               | Get a book with reader + tags             |
| POST   | `/api/books`                  | Create a book                             |
| PUT    | `/api/books/:id`               | Update a book                             |
| DELETE | `/api/books/:id`               | Delete a book (tags detached automatically) |
| POST   | `/api/books/:id/tags`          | Attach a tag (creates it if new)          |
| DELETE | `/api/books/:id/tags/:tagId`   | Detach a tag                              |

## Pillar 4 — The Shield: integrity & security

- Every query uses **parameterized placeholders** (`?`), never string
  concatenation — the exact fix shown in "Neutralizing Attacks with
  Parameterized Queries." User input is always treated as data, never as
  executable SQL.
- Constraint violations are caught and translated to clean HTTP responses:
  - Duplicate `UNIQUE` value → `409 Conflict`
  - Invalid `FOREIGN KEY` reference → `400 Bad Request`
  - `CHECK` violation → `400 Bad Request`
- Application-level validation (`src/middleware/validate.js`) rejects bad
  input before it reaches the database at all — defense in depth, not
  reliance on the database alone.

## Example requests

```bash
# Create a reader
curl -X POST http://localhost:3000/api/readers \
  -H "Content-Type: application/json" \
  -d '{"name":"Priya Sharma","email":"priya@example.com"}'

# Create a book linked to that reader
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"Dune","author":"Frank Herbert","status":"reading","progress":15,"reader_id":3}'

# Tag it (many-to-many)
curl -X POST http://localhost:3000/api/books/4/tags \
  -H "Content-Type: application/json" \
  -d '{"name":"sci-fi"}'

# Filter books by status and reader
curl "http://localhost:3000/api/books?status=reading&reader_id=3"

# Attempt a duplicate email — expect 409
curl -X POST http://localhost:3000/api/readers \
  -H "Content-Type: application/json" \
  -d '{"name":"Dupe","email":"priya@example.com"}'
```

project photos => 
<img width="1920" height="1080" alt="Screenshot 2026-07-10 215529" src="https://github.com/user-attachments/assets/ae837079-e4cd-47a5-b35f-07a1491d9221" />
<img width="1920" height="1080" alt="Screenshot 2026-07-10 215636" src="https://github.com/user-attachments/assets/a36dbac3-8f57-4a91-bd94-ff15fec385d0" />
<img width="1920" height="1080" alt="Screenshot 2026-07-10 215557" src="https://github.com/user-attachments/assets/6dd041e1-c4a0-4a6c-bdef-26d6bc7b9ffb" />
<img width="1920" height="1080" alt="Screenshot 2026-07-10 215720" src="https://github.com/user-attachments/assets/b58acea1-9f8e-4bb9-94db-c66ce55a46f0" />

