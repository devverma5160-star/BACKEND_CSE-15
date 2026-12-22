const express = require("express");
const router = express.Router();
const controller = require("../controllers/issueController");

router.route("/")
  .post(controller.issueBook)
  .get(controller.getIssues);

router.put("/:id/return", controller.returnBook);

module.exports = router;
