import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ background: '#ff2d78', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ color: 'white', fontSize: '1.5rem' }}>🛒 ShopNest</h1>
      <div style={{ display: 'flex', gap: '20px' }}>
        {['/', '/products', '/cart', '/login'].map((path, i) => (
          <NavLink key={i} to={path} style={{ color: 'white', textDecoration: 'none', fontWeight: 500 }}>
            {['Home', 'Products', 'Cart', 'Login'][i]}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
