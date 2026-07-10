const express = require("express");
const controller = require("../controllers/readersController");
const { validateReader } = require("../middleware/validate");

const router = express.Router();

router.get("/", controller.list);
router.get("/:id", controller.getOne);
router.post("/", validateReader({ partial: false }), controller.create);
router.put("/:id", validateReader({ partial: true }), controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
