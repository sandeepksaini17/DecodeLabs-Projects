const express = require("express");
const controller = require("../controllers/booksController");
const { validateBook } = require("../middleware/validate");

const router = express.Router();

router.get("/", controller.list);
router.get("/:id", controller.getOne);
router.post("/", validateBook({ partial: false }), controller.create);
router.put("/:id", validateBook({ partial: true }), controller.update);
router.delete("/:id", controller.remove);

// Many-to-many tag management: /api/books/:id/tags
router.post("/:id/tags", controller.addTag);
router.delete("/:id/tags/:tagId", controller.removeTag);

module.exports = router;
