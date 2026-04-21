const express = require('express');
const router = express.Router();

// In-memory cart (use DB in production)
let cart = [];

// GET /api/cart
router.get('/', (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.json({ items: cart, total, count: cart.length });
});

// POST /api/cart — add item
router.post('/', (req, res) => {
  const { id, name, price, emoji } = req.body;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, emoji, qty: 1 });
  }
  res.json({ message: 'Item added to cart', cart });
});

// DELETE /api/cart/:id — remove item
router.delete('/:id', (req, res) => {
  cart = cart.filter(i => i.id !== Number(req.params.id));
  res.json({ message: 'Item removed', cart });
});

// DELETE /api/cart — clear cart
router.delete('/', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

module.exports = router;
