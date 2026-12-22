const express = require("express");
const router = express.Router();
const controller = require("../controllers/orderController");

router.post("/", controller.placeOrder);
router.get("/", controller.getOrders);
router.get("/:id", controller.getOrderById);

module.exports = router;
