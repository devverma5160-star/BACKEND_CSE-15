const mongoose = require("mongoose");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

exports.addToCart = async (req, res) => {
    try {
        const { customerId, productId, quantity } = req.body;
        if (!customerId || !mongoose.isValidObjectId(productId) || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({ message: "Provide customerId, valid productId and positive integer quantity." });
        }

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        let cart = await Cart.findOne({ customerId });
        if (!cart) cart = new Cart({ customerId, items: [] });

        const existing = cart.items.find(item => item.productId.toString() === productId);
        const requestedQuantity = (existing ? existing.quantity : 0) + quantity;

        if (requestedQuantity > product.stock) {
            return res.status(400).json({ message: "Insufficient stock", availableStock: product.stock });
        }

        if (existing) existing.quantity = requestedQuantity;
        else cart.items.push({ productId, quantity });

        await cart.save();
        return res.status(200).json({ message: "Cart updated", cart });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

exports.getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ customerId: req.params.customerId }).populate("items.productId");
        if (!cart) return res.status(404).json({ message: "Cart not found" });
        return res.status(200).json(cart);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

exports.removeFromCart = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.productId)) return res.status(400).json({ message: "Invalid product ID" });
        const cart = await Cart.findOne({ customerId: req.params.customerId });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.items = cart.items.filter(item => item.productId.toString() !== req.params.productId);
        await cart.save();
        return res.status(200).json({ message: "Item removed from cart", cart });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};
