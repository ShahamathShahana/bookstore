import Order from "../models/Order.js";

// Place Order
export const createOrder = async (req, res) => {
  try {
    const { books, totalPrice } = req.body;
    const order = new Order({ userId: req.user.id, books, totalPrice });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get user orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).populate("books.bookId");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Admin: View all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("userId").populate("books.bookId");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};