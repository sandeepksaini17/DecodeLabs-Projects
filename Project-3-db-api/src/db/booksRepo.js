const db = require("./connection");

const BASE_SELECT = `
  SELECT b.id, b.title, b.author, b.status, b.progress, b.reader_id,
         r.name AS reader_name
  FROM books b
  LEFT JOIN readers r ON r.id = b.reader_id
`;

function attachTags(book) {
  if (!book) return book;
  const tags = db
    .prepare(
      `SELECT t.id, t.name
       FROM tags t
       JOIN book_tags bt ON bt.tag_id = t.id
       WHERE bt.book_id = ?
       ORDER BY t.name`
    )
    .all(book.id);
  return { ...book, tags };
}

function getAll({ status, reader_id } = {}) {
  const clauses = [];
  const params = [];

  if (status) {
    clauses.push("b.status = ?");
    params.push(status);
  }
  if (reader_id) {
    clauses.push("b.reader_id = ?");
    params.push(reader_id);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db.prepare(`${BASE_SELECT} ${where} ORDER BY b.id`).all(...params);
  return rows.map(attachTags);
}

function getById(id) {
  const book = db.prepare(`${BASE_SELECT} WHERE b.id = ?`).get(id);
  return attachTags(book);
}

function create({ title, author, status, progress, reader_id }) {
  const stmt = db.prepare(
    "INSERT INTO books (title, author, status, progress, reader_id) VALUES (?, ?, ?, ?, ?)"
  );
  const info = stmt.run(title, author, status, progress, reader_id ?? null);
  return getById(Number(info.lastInsertRowid));
}

function update(id, fields) {
  const existing = db.prepare("SELECT * FROM books WHERE id = ?").get(id);
  if (!existing) return null;

  const title = fields.title ?? existing.title;
  const author = fields.author ?? existing.author;
  const status = fields.status ?? existing.status;
  const progress = fields.progress ?? existing.progress;
  const reader_id = fields.reader_id !== undefined ? fields.reader_id : existing.reader_id;

  db.prepare(
    "UPDATE books SET title = ?, author = ?, status = ?, progress = ?, reader_id = ? WHERE id = ?"
  ).run(title, author, status, progress, reader_id, id);

  return getById(id);
}

function remove(id) {
  // book_tags rows are cleaned up automatically via ON DELETE CASCADE.
  const info = db.prepare("DELETE FROM books WHERE id = ?").run(id);
  return info.changes > 0;
}

/** Attach a tag to a book, creating the tag if it doesn't exist yet. */
function addTag(bookId, tagName) {
  const normalized = tagName.trim().toLowerCase();

  db.prepare("INSERT OR IGNORE INTO tags (name) VALUES (?)").run(normalized);
  const tag = db.prepare("SELECT id FROM tags WHERE name = ?").get(normalized);

  db.prepare("INSERT OR IGNORE INTO book_tags (book_id, tag_id) VALUES (?, ?)").run(bookId, tag.id);

  return getById(bookId);
}

function removeTag(bookId, tagId) {
  db.prepare("DELETE FROM book_tags WHERE book_id = ? AND tag_id = ?").run(bookId, tagId);
  return getById(bookId);
}

module.exports = { getAll, getById, create, update, remove, addTag, removeTag };
