const express = require('express');
const router = express.Router();

let orders = [];

// GET /api/orders
router.get('/', (req, res) => {
  res.json({ count: orders.length, orders });
});

// POST /api/orders — place order
router.post('/', (req, res) => {
  const { items, total, address } = req.body;
  if (!items || items.length === 0)
    return res.status(400).json({ error: 'No items in order' });

  const order = {
    id: `ORD-${Date.now()}`,
    items,
    total,
    address,
    status: 'confirmed',
    placedAt: new Date().toISOString(),
  };
  orders.push(order);
  res.status(201).json({ message: '✅ Order placed successfully!', order });
});

// GET /api/orders/:id
router.get('/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

module.exports = router;
