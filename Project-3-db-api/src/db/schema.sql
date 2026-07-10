-- ============================================================
-- Chapters DB schema
-- Relational geometry demonstrated:
--   readers  1 ───< books        (one-to-many, via books.reader_id)
--   books    M ───< book_tags >─── M  tags   (many-to-many, junction table)
-- Constraints enforce integrity at the database level, never
-- trusting the application layer alone ("The database is the
-- final source of truth").
-- ============================================================

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS readers (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  name  TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS books (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  title     TEXT NOT NULL,
  author    TEXT NOT NULL,
  status    TEXT NOT NULL DEFAULT 'wishlist'
              CHECK (status IN ('wishlist', 'reading', 'finished')),
  progress  INTEGER NOT NULL DEFAULT 0
              CHECK (progress >= 0 AND progress <= 100),
  reader_id INTEGER,
  FOREIGN KEY (reader_id) REFERENCES readers(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS tags (
  id   INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE
);

-- Junction table resolving the many-to-many relationship.
CREATE TABLE IF NOT EXISTS book_tags (
  book_id INTEGER NOT NULL,
  tag_id  INTEGER NOT NULL,
  PRIMARY KEY (book_id, tag_id),
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
  FOREIGN KEY (tag_id)  REFERENCES tags(id)  ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_books_reader_id ON books(reader_id);
CREATE INDEX IF NOT EXISTS idx_books_status ON books(status);
