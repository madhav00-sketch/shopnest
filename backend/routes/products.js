const express = require('express');
const router = express.Router();

const products = [
  { id: 1, emoji: '👟', name: 'Running Shoes', description: 'Premium comfort for everyday use', price: 1299, category: 'footwear', stock: 50 },
  { id: 2, emoji: '🎧', name: 'Wireless Earbuds', description: 'Crystal clear sound, all day', price: 999, category: 'electronics', stock: 30 },
  { id: 3, emoji: '📱', name: 'Phone Stand', description: 'Adjustable & portable design', price: 349, category: 'accessories', stock: 100 },
  { id: 4, emoji: '💼', name: 'Laptop Bag', description: 'Fits 15.6" laptops, waterproof', price: 799, category: 'bags', stock: 40 },
  { id: 5, emoji: '⌚', name: 'Smart Watch', description: 'Track fitness & notifications', price: 2499, category: 'electronics', stock: 20 },
  { id: 6, emoji: '📚', name: 'Notebook Set', description: '3-pack premium ruled notebooks', price: 199, category: 'stationery', stock: 200 },
];

// GET /api/products — get all products
router.get('/', (req, res) => {
  const { category, minPrice, maxPrice } = req.query;
  let result = [...products];

  if (category) result = result.filter(p => p.category === category);
  if (minPrice) result = result.filter(p => p.price >= Number(minPrice));
  if (maxPrice) result = result.filter(p => p.price <= Number(maxPrice));

  res.json({ count: result.length, products: result });
});

// GET /api/products/:id — get single product
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;
