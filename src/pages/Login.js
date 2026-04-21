import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../utils/api';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setLoading(true);
    setMsg('');
    try {
      const res = isLogin
        ? await login({ email: form.email, password: form.password })
        : await register(form);
      localStorage.setItem('token', res.data.token);
      setMsg('✅ Success! Redirecting...');
      setTimeout(() => navigate('/products'), 1000);
    } catch (err) {
      setMsg(err.response?.data?.error || '❌ Something went wrong. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '80px auto', padding: '40px', background: 'white', borderRadius: '20px', boxShadow: '0 8px 40px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '6px', color: '#ff2d78' }}>{isLogin ? 'Login' : 'Sign Up'}</h2>
      <p style={{ textAlign: 'center', color: '#888', marginBottom: '28px', fontSize: '0.9rem' }}>ShopNest Account</p>

      {!isLogin && (
        <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
          style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '14px', fontSize: '0.95rem', outline: 'none', display: 'block' }} />
      )}
      <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
        style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '14px', fontSize: '0.95rem', outline: 'none', display: 'block' }} />
      <input placeholder="Password" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
        style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', marginBottom: '20px', fontSize: '0.95rem', outline: 'none', display: 'block' }} />

      {msg && <p style={{ textAlign: 'center', marginBottom: '14px', fontSize: '0.88rem', color: msg.startsWith('✅') ? '#22c55e' : '#ff2d78' }}>{msg}</p>}

      <button onClick={handleSubmit} disabled={loading}
        style={{ width: '100%', padding: '13px', background: 'linear-gradient(135deg,#ff2d78,#ff6b1a)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
        {loading ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
      </button>
      <p style={{ textAlign: 'center', marginTop: '16px', color: '#888', fontSize: '0.9rem' }}>
        {isLogin ? "Don't have an account? " : 'Already have an account? '}
        <span onClick={() => setIsLogin(!isLogin)} style={{ color: '#ff2d78', cursor: 'pointer', fontWeight: 600 }}>
          {isLogin ? 'Sign Up' : 'Login'}
        </span>
      </p>
    </div>
  );
};

export default Login;
