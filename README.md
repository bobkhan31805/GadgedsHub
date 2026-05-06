# GadgetHub — Modern E-Commerce Application

A production-ready full-stack MERN (MongoDB, Express, React, Node.js) web application for a tech gadget store.

## Features
- **Storefront**: Browse products by category, search gadgets, and view detailed descriptions.
- **Guest Checkout**: No account needed for customers. Simply add to cart and provide shipping details.
- **Admin Portal**: Secure dashboard for managing products, viewing orders, and tracking revenue.
- **Responsive UI**: Optimized for both mobile and desktop views using Bootstrap 5.
- **JWT Auth**: Secure admin login with JSON Web Tokens.

---

## 🚀 Local Setup Instructions

### 1. Database Setup
1. Create a free account on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new cluster and get your **Connection String (URI)**.
3. Make sure to whitelist your IP in the Network Access tab.

### 2. Backend Setup (`/server`)
1. Open a terminal in the `server` directory.
2. Create a `.env` file based on `.env.example`:
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=your_mongodb_atlas_uri_here
   JWT_SECRET=any_random_string
   ```
3. Run `npm install` to install dependencies.
4. **Seed the database**: Run `npm run seed` (or `node data/seed.js`) to populate the store with initial products and create the admin user.
   - **Admin Login**: `admin@gadgethub.com` / `admin123@password`
5. Run `npm start` (or `npm run dev` if you have nodemon) to start the server.

### 3. Frontend Setup (`/client`)
1. Open a terminal in the `client` directory.
2. Create a `.env` file based on `.env.example`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Run `npm install` to install dependencies.
4. Run `npm run dev` to start the development server.
5. Open `http://localhost:5173` in your browser.

---

## 📖 API Documentation

### Public Routes
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/orders` - Place a new guest order

### Auth Routes
- `POST /api/auth/login` - Admin login

### Admin Routes (Protected)
- `GET /api/admin/stats` - Dashboard statistics
- `POST /api/admin/products` - Create new product
- `PUT /api/admin/products/:id` - Update product
- `DELETE /api/admin/products/:id` - Delete product
- `GET /api/admin/orders` - View all orders
- `PUT /api/admin/orders/:id/status` - Update order status

---

## 🏗️ Technologies Used
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB
- **Frontend**: React (Vite), React Router, Context API
- **Styling**: Bootstrap 5, Lucide-React (Icons)
- **Utilities**: Axios, JWT, Bcryptjs, React-Toastify

## 📚 Learning Resources
- [React Documentation](https://react.dev/)
- [Express.js Guide](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/docs/)
- [MongoDB Atlas Guide](https://www.mongodb.com/docs/atlas/getting-started/)
