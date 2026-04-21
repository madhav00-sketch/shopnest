# ShopNest — Backend API

REST API built with Node.js + Express for the ShopNest e-commerce platform.

## 🚀 Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Server runs on **http://localhost:5000**

## 📡 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user, returns JWT |

### Products
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products?category=electronics` | Filter by category |
| GET | `/api/products/:id` | Get single product |

### Cart
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/cart` | View cart |
| POST | `/api/cart` | Add item to cart |
| DELETE | `/api/cart/:id` | Remove item |
| DELETE | `/api/cart` | Clear cart |

### Orders
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/orders` | Get all orders |
| POST | `/api/orders` | Place order |
| GET | `/api/orders/:id` | Get order by ID |

## 🛠 Tech Stack
- Node.js + Express
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)
- dotenv

## 👤 Author
**N Jai Madhav** — [GitHub](https://github.com/madhav00-sketch)
