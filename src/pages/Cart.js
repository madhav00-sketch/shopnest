import React, { useState, useEffect } from 'react';
import { getCart, removeFromCart, clearCart, placeOrder } from '../utils/api';

const Cart = () => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchCart = () => {
    getCart()
      .then(res => setCart(res.data))
      .catch(() => setCart({ items: [], total: 0 }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCart(); }, []);

  const handleRemove = async (id) => {
    try { await removeFromCart(id); fetchCart(); }
    catch { setCart(c => ({ ...c, items: c.items.filter(i => i.id !== id) })); }
  };

  const handleOrder = async () => {
    try {
      await placeOrder({ items: cart.items, total: cart.total, address: '123 Main St' });
      await clearCart();
      setMsg('✅ Order placed successfully!');
      setCart({ items: [], total: 0 });
    } catch {
      setMsg('❌ Could not place order. Is backend running?');
    }
  };

  if (loading) return <p style={{ textAlign: 'center', padding: 60 }}>Loading cart...</p>;

  return (
    <div style={{ maxWidth: 600, margin: '60px auto', padding: '0 20px' }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: 24 }}>🛒 Your Cart</h2>
      {msg && <p style={{ color: msg.startsWith('✅') ? '#22c55e' : '#ff2d78', marginBottom: 16 }}>{msg}</p>}
      {cart.items.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#888' }}>
          <div style={{ fontSize: '3rem' }}>🛒</div>
          <p style={{ marginTop: 12 }}>Your cart is empty!</p>
        </div>
      ) : (
        <>
          {cart.items.map((item, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'white', borderRadius: 12, marginBottom: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
              <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span>
              <span style={{ flex: 1, marginLeft: 12, fontWeight: 500 }}>{item.name} x{item.qty}</span>
              <span style={{ color: '#ff2d78', fontWeight: 700 }}>₹{item.price * item.qty}</span>
              <button onClick={() => handleRemove(item.id)} style={{ marginLeft: 16, background: 'none', border: 'none', cursor: 'pointer', color: '#999', fontSize: '1.1rem' }}>✕</button>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderTop: '2px solid #eee', marginTop: 8, fontWeight: 700, fontSize: '1.1rem' }}>
            <span>Total</span><span style={{ color: '#ff2d78' }}>₹{cart.total}</span>
          </div>
          <button onClick={handleOrder} style={{ width: '100%', padding: 14, background: 'linear-gradient(135deg,#ff2d78,#ff6b1a)', color: 'white', border: 'none', borderRadius: 12, fontWeight: 700, fontSize: '1rem', cursor: 'pointer', marginTop: 8 }}>
            Place Order →
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
