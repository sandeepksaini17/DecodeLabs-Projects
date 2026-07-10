const express = require("express");
const controller = require("../controllers/booksController");
const { validateBook } = require("../middleware/validateBook");

const router = express.Router();

// Resources are nouns, methods are verbs — /books, never /getBooks.
router.get("/", controller.listBooks);
router.get("/:id", controller.getBook);
router.post("/", validateBook({ partial: false }), controller.createBook);
router.put("/:id", validateBook({ partial: true }), controller.updateBook);
router.delete("/:id", controller.deleteBook);

module.exports = router;
