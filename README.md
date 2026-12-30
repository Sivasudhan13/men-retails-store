# WHITE HOUSE — Premium Football Jersey E-Commerce Platform

A full-stack MERN e-commerce application for **WHITE HOUSE** (`@white_house._`), built for football jerseys, vintage kits, retro football shirts, and football-inspired fashion.

## Architecture

- **Frontend (`frontend/`)**: React 18, Vite, Tailwind CSS, Framer Motion, GSAP + ScrollTrigger, Three.js / React Three Fiber, React Router, Lucide React.
- **Backend (`backend/`)**: Node.js, Express.js, MongoDB + Mongoose, JWT authentication, bcryptjs password hashing, express-validator, Helmet, CORS, and rate limiting.
- **Admin Panel**: Intentionally excluded from this phase.

---

## Prerequisites

- **Node.js** v18+ (tested with v22.17.0)
- **MongoDB** (local MongoDB instance or MongoDB Atlas connection string)

---

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Update `backend/.env` with your MongoDB URI, JWT secret, and store settings:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/white_house_store
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
ONLINE_PAYMENTS_ENABLED=false
WHATSAPP_ORDER_NUMBER=919876543210
```

### Seed Sample Development Data

> Note: The seed script inserts **sample placeholder products** (`isSample: true`) for development and layout verification only. Replace with real inventory when ready.

```bash
npm run seed
```

### Start Backend Server

```bash
# Development (watch mode)
npm run dev

# Production
npm start
```

---

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env` if your API runs on a different URL:

```env
VITE_API_URL=http://localhost:5000/api
```

### Start Frontend Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### Production Build

```bash
cd frontend
npm run build
npm run preview
```

---

## Replacing Static Assets

All product, category, hero, banner, brand, and Instagram images are stored locally under `frontend/public/images/`:

- `frontend/public/images/hero/`
- `frontend/public/images/products/`
- `frontend/public/images/categories/`
- `frontend/public/images/banners/`
- `frontend/public/images/instagram/`
- `frontend/public/images/brand/`

Replace the `.svg` placeholders with your photography (or update image paths in your MongoDB `Product` documents and `backend/src/config/categories.js`) without modifying UI components.

---

## API Endpoints

- `GET /api/health` — API health check
- `GET /api/config` — Public store configuration
- `GET /api/products` — Filterable, searchable, sortable, paginated products
- `GET /api/products/featured` — Featured products
- `GET /api/products/:slug` — Product detail + related items
- `GET /api/categories` — Configurable store categories with item counts
- `POST /api/orders` — Create validated order enquiry (with atomic stock verification)
- `GET /api/orders/:orderNumber` — Public order status lookup (no PII exposed)
- `POST /api/auth/register` — Customer registration
- `POST /api/auth/login` — Customer login
- `GET /api/auth/me` — Authenticated customer profile
- `GET /api/wishlist` — Get authenticated customer wishlist
- `POST /api/wishlist` — Add item to wishlist
- `DELETE /api/wishlist/:productId` — Remove item from wishlist
- `POST /api/contact` — Submit contact enquiry
