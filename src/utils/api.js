import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Products
export const getProducts = (params) => API.get('/products', { params });
export const getProduct = (id) => API.get(`/products/${id}`);

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Cart
export const getCart = () => API.get('/cart');
export const addToCart = (item) => API.post('/cart', item);
export const removeFromCart = (id) => API.delete(`/cart/${id}`);
export const clearCart = () => API.delete('/cart');

// Orders
export const placeOrder = (data) => API.post('/orders', data);
export const getOrders = () => API.get('/orders');

export default API;
