const express = require("express");
const router = express.Router();
const controller = require("../controllers/cartController");

router.post("/add", controller.addToCart);
router.get("/:customerId", controller.getCart);
router.delete("/:customerId/:productId", controller.removeFromCart);

module.exports = router;
