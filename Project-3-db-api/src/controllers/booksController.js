const repo = require("../db/booksRepo");

function list(req, res) {
  const { status, reader_id } = req.query;
  const books = repo.getAll({ status, reader_id: reader_id ? Number(reader_id) : undefined });
  res.status(200).json({ data: books, count: books.length });
}

function getOne(req, res) {
  const id = Number(req.params.id);
  const book = repo.getById(id);
  if (!book) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No book with id ${id}.` } });
  }
  res.status(200).json({ data: book });
}

function create(req, res) {
  const book = repo.create(req.validatedBook);
  res.status(201).json({ data: book });
}

function update(req, res) {
  const id = Number(req.params.id);
  const updated = repo.update(id, req.validatedBook);
  if (!updated) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No book with id ${id}.` } });
  }
  res.status(200).json({ data: updated });
}

function remove(req, res) {
  const id = Number(req.params.id);
  const removed = repo.remove(id);
  if (!removed) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No book with id ${id}.` } });
  }
  res.status(204).send();
}

function addTag(req, res) {
  const id = Number(req.params.id);
  const { name } = req.body || {};
  if (!repo.getById(id)) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No book with id ${id}.` } });
  }
  if (typeof name !== "string" || name.trim().length === 0) {
    return res.status(400).json({
      error: { code: "VALIDATION_ERROR", message: "A non-empty 'name' field is required." }
    });
  }
  res.status(200).json({ data: repo.addTag(id, name) });
}

function removeTag(req, res) {
  const id = Number(req.params.id);
  const tagId = Number(req.params.tagId);
  if (!repo.getById(id)) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No book with id ${id}.` } });
  }
  res.status(200).json({ data: repo.removeTag(id, tagId) });
}

module.exports = { list, getOne, create, update, remove, addTag, removeTag };
