const db = require("./connection");

function getAll() {
  return db.prepare("SELECT id, name, email FROM readers ORDER BY id").all();
}

function getById(id) {
  return db.prepare("SELECT id, name, email FROM readers WHERE id = ?").get(id);
}

function create({ name, email }) {
  const stmt = db.prepare("INSERT INTO readers (name, email) VALUES (?, ?)");
  const info = stmt.run(name, email);
  return getById(Number(info.lastInsertRowid));
}

function update(id, fields) {
  const existing = getById(id);
  if (!existing) return null;

  const name = fields.name ?? existing.name;
  const email = fields.email ?? existing.email;

  db.prepare("UPDATE readers SET name = ?, email = ? WHERE id = ?").run(name, email, id);
  return getById(id);
}

function remove(id) {
  const info = db.prepare("DELETE FROM readers WHERE id = ?").run(id);
  return info.changes > 0;
}

/** All books belonging to this reader — demonstrates the 1:M join. */
function getBooksForReader(id) {
  return db
    .prepare("SELECT id, title, author, status, progress FROM books WHERE reader_id = ? ORDER BY id")
    .all(id);
}

module.exports = { getAll, getById, create, update, remove, getBooksForReader };
