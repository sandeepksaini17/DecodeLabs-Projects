const repo = require("../db/readersRepo");

function list(req, res) {
  res.status(200).json({ data: repo.getAll() });
}

function getOne(req, res) {
  const id = Number(req.params.id);
  const reader = repo.getById(id);
  if (!reader) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No reader with id ${id}.` } });
  }
  res.status(200).json({ data: { ...reader, books: repo.getBooksForReader(id) } });
}

function create(req, res) {
  const reader = repo.create(req.validatedReader);
  res.status(201).json({ data: reader });
}

function update(req, res) {
  const id = Number(req.params.id);
  const updated = repo.update(id, req.validatedReader);
  if (!updated) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No reader with id ${id}.` } });
  }
  res.status(200).json({ data: updated });
}

function remove(req, res) {
  const id = Number(req.params.id);
  const removed = repo.remove(id);
  if (!removed) {
    return res.status(404).json({ error: { code: "NOT_FOUND", message: `No reader with id ${id}.` } });
  }
  res.status(204).send();
}

module.exports = { list, getOne, create, update, remove };
