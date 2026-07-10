const store = require("../data/store");

/** GET /api/books  — list all books, optionally filtered by ?status= */
function listBooks(req, res) {
  const { status } = req.query;
  let books = store.getAll();

  if (status) {
    books = books.filter((b) => b.status === status);
  }

  res.status(200).json({ data: books, count: books.length });
}

/** GET /api/books/:id — fetch a single book */
function getBook(req, res) {
  const id = Number(req.params.id);
  const book = store.getById(id);

  if (!book) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: `No book found with id ${id}.` }
    });
  }

  res.status(200).json({ data: book });
}

/** POST /api/books — create a new book */
function createBook(req, res) {
  const book = store.create(req.validatedBook);
  res.status(201).json({ data: book });
}

/** PUT /api/books/:id — update an existing book */
function updateBook(req, res) {
  const id = Number(req.params.id);
  const updated = store.update(id, req.validatedBook);

  if (!updated) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: `No book found with id ${id}.` }
    });
  }

  res.status(200).json({ data: updated });
}

/** DELETE /api/books/:id — remove a book */
function deleteBook(req, res) {
  const id = Number(req.params.id);
  const removed = store.remove(id);

  if (!removed) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: `No book found with id ${id}.` }
    });
  }

  res.status(204).send();
}

module.exports = { listBooks, getBook, createBook, updateBook, deleteBook };
