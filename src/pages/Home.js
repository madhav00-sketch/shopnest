import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #ff2d78, #ff6b1a)',
        color: 'white', textAlign: 'center', padding: '100px 20px'
      }}>
        <h2 style={{ fontSize: '2.8rem', marginBottom: '16px' }}>Shop Everything, Anywhere</h2>
        <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '32px' }}>
          Discover thousands of products at unbeatable prices.
        </p>
        <Link to="/products" style={{
          background: 'white', color: '#ff2d78', padding: '14px 36px',
          borderRadius: '30px', fontWeight: 700, textDecoration: 'none', fontSize: '1rem'
        }}>
          Browse Products
        </Link>
      </div>

      {/* Features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '24px', padding: '60px 40px', maxWidth: '900px', margin: '0 auto' }}>
        {[
          { icon: '🚀', title: 'Fast Delivery', desc: 'Get your orders in 2-3 business days' },
          { icon: '🔒', title: 'Secure Payment', desc: 'Your payment info is always safe' },
          { icon: '↩️', title: 'Easy Returns', desc: '30-day hassle-free return policy' },
        ].map((f, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '32px 20px', background: '#f9f9f9', borderRadius: '16px' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{f.icon}</div>
            <h3 style={{ marginBottom: '8px' }}>{f.title}</h3>
            <p style={{ color: '#888', fontSize: '0.9rem' }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
