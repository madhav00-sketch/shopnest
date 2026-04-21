import React from 'react';

const ProductCard = ({ emoji, name, description, price, onAdd }) => {
  return (
    <div style={{
      background: 'white', borderRadius: '16px', padding: '24px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'center',
      transition: 'transform 0.2s', cursor: 'pointer'
    }}>
      <div style={{ fontSize: '3rem', marginBottom: '12px' }}>{emoji}</div>
      <h3 style={{ marginBottom: '8px', color: '#222' }}>{name}</h3>
      <p style={{ color: '#888', fontSize: '0.85rem', marginBottom: '14px' }}>{description}</p>
      <div style={{ fontSize: '1.3rem', fontWeight: 700, color: '#ff2d78', marginBottom: '14px' }}>
        ₹{price}
      </div>
      <button
        onClick={onAdd}
        style={{
          background: '#ff2d78', color: 'white', border: 'none',
          padding: '10px 24px', borderRadius: '20px', cursor: 'pointer',
          fontWeight: 600, fontSize: '0.9rem'
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
