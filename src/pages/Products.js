import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { getProducts, addToCart } from '../utils/api';

const fallbackProducts = [
  { id: 1, emoji: '👟', name: 'Running Shoes', description: 'Premium comfort for everyday use', price: 1299 },
  { id: 2, emoji: '🎧', name: 'Wireless Earbuds', description: 'Crystal clear sound, all day', price: 999 },
  { id: 3, emoji: '📱', name: 'Phone Stand', description: 'Adjustable & portable design', price: 349 },
  { id: 4, emoji: '💼', name: 'Laptop Bag', description: 'Fits 15.6" laptops, waterproof', price: 799 },
  { id: 5, emoji: '⌚', name: 'Smart Watch', description: 'Track fitness & notifications', price: 2499 },
  { id: 6, emoji: '📚', name: 'Notebook Set', description: '3-pack premium ruled notebooks', price: 199 },
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data.products))
      .catch(() => setProducts(fallbackProducts))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (product) => {
    try {
      await addToCart({ id: product.id, name: product.name, price: product.price, emoji: product.emoji });
    } catch { /* backend offline */ }
    setCartCount(c => c + 1);
    setMsg(`✅ ${product.name} added to cart!`);
    setTimeout(() => setMsg(''), 2000);
  };

  return (
    <div style={{ padding: '40px', background: '#f5f5f5', minHeight: '100vh' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '8px', fontSize: '2rem' }}>All Products</h2>
      <p style={{ textAlign: 'center', color: '#888', marginBottom: '24px' }}>🛒 {cartCount} items in cart</p>
      {msg && <div style={{ textAlign: 'center', background: '#22c55e', color: 'white', padding: '10px', borderRadius: '10px', maxWidth: '360px', margin: '0 auto 20px' }}>{msg}</div>}
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading products...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
          {products.map(p => <ProductCard key={p.id} {...p} onAdd={() => handleAdd(p)} />)}
        </div>
      )}
    </div>
  );
};

export default Products;
