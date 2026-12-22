const express = require("express");
const router = express.Router();
const controller = require("../controllers/bookController");

router.route("/")
  .post(controller.createBook)
  .get(controller.getBooks);

router.route("/:id")
  .get(controller.getBook)
  .put(controller.updateBook)
  .delete(controller.deleteBook);

module.exports = router;
