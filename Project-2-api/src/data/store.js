/**
 * In-memory data store.
 *
 * This stands in for a database so Project 2 can focus purely on API
 * design: request handling, validation, and response shape. Swapping
 * this module for a real database later should not require touching
 * the routes or controllers — that boundary is the point.
 */

let books = [
  { id: 1, title: "The Night Circus", author: "Erin Morgenstern", status: "reading", progress: 62 },
  { id: 2, title: "Atomic Habits", author: "James Clear", status: "finished", progress: 100 },
  { id: 3, title: "Project Hail Mary", author: "Andy Weir", status: "wishlist", progress: 0 }
];
let nextId = 4;

function getAll() {
  return books;
}

function getById(id) {
  return books.find((b) => b.id === id);
}

function create(book) {
  const newBook = { id: nextId++, ...book };
  books.push(newBook);
  return newBook;
}

function update(id, updates) {
  const book = getById(id);
  if (!book) return null;
  Object.assign(book, updates);
  return book;
}

function remove(id) {
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) return false;
  books.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
