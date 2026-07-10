const db = require("./connection");

console.log("Seeding database...");

db.exec(`
  DELETE FROM book_tags;
  DELETE FROM books;
  DELETE FROM tags;
  DELETE FROM readers;
`);

const insertReader = db.prepare("INSERT INTO readers (name, email) VALUES (?, ?)");
const alice = insertReader.run("Alice Kapoor", "alice@example.com");
const raj = insertReader.run("Raj Mehta", "raj@example.com");

const insertBook = db.prepare(
  "INSERT INTO books (title, author, status, progress, reader_id) VALUES (?, ?, ?, ?, ?)"
);
const b1 = insertBook.run("The Night Circus", "Erin Morgenstern", "reading", 62, Number(alice.lastInsertRowid));
const b2 = insertBook.run("Atomic Habits", "James Clear", "finished", 100, Number(alice.lastInsertRowid));
const b3 = insertBook.run("Project Hail Mary", "Andy Weir", "wishlist", 0, Number(raj.lastInsertRowid));

const insertTag = db.prepare("INSERT INTO tags (name) VALUES (?)");
const fantasy = insertTag.run("fantasy");
const scifi = insertTag.run("sci-fi");
const nonfiction = insertTag.run("non-fiction");

const link = db.prepare("INSERT INTO book_tags (book_id, tag_id) VALUES (?, ?)");
link.run(Number(b1.lastInsertRowid), Number(fantasy.lastInsertRowid));
link.run(Number(b2.lastInsertRowid), Number(nonfiction.lastInsertRowid));
link.run(Number(b3.lastInsertRowid), Number(scifi.lastInsertRowid));

console.log("Seed complete: 2 readers, 3 books, 3 tags.");
