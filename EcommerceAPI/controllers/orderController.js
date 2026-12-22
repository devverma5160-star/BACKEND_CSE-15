const mongoose = require("mongoose");
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.placeOrder = async (req, res) => {
    try {
        const { customerId } = req.body;
        if (!customerId) return res.status(400).json({ message: "customerId is required" });

        const cart = await Cart.findOne({ customerId });
        if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

        const orderItems = [];
        let totalAmount = 0;

        // Check all items before changing stock.
        for (const item of cart.items) {
            const product = await Product.findById(item.productId);
            if (!product) return res.status(404).json({ message: `Product ${item.productId} not found` });
            if (product.stock < item.quantity) {
                return res.status(400).json({ message: `Insufficient stock for ${product.productName}` });
            }
            orderItems.push({ productId: product._id, quantity: item.quantity, price: product.price });
            totalAmount += product.price * item.quantity;
        }

        // Reduce stock only after all items pass validation.
        for (const item of cart.items) {
            const updated = await Product.updateOne(
                { _id: item.productId, stock: { $gte: item.quantity } },
                { $inc: { stock: -item.quantity } }
            );
            if (updated.modifiedCount !== 1) {
                return res.status(409).json({ message: "Stock changed while placing order. Please retry." });
            }
        }

        const order = await Order.create({ customerId, items: orderItems, totalAmount });
        await Cart.deleteOne({ _id: cart._id });

        return res.status(201).json({ message: "Order placed successfully", order });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("items.productId").sort({ createdAt: -1 });
        return res.status(200).json(orders);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid order ID" });
        const order = await Order.findById(req.params.id).populate("items.productId");
        if (!order) return res.status(404).json({ message: "Order not found" });
        return res.status(200).json(order);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
