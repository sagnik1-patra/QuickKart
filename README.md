# QuickKart: 15-Min Hyperlocal Grocery & E-Commerce Marketplace

QuickKart is a production-ready, feature-rich hyperlocal grocery and e-commerce marketplace platform matching the UI/UX and workflow standards of modern quick-commerce giants like Blinkit, Zepto, and Instamart.

Designed in full-stack JavaScript (React + Node.js + MongoDB + Socket.io), it spans **4 integrated user roles** (Customer, Shop Owner, Delivery Partner, and Admin) and comprises **22 distinct core views** formatted into a cohesive design system with dark-mode toggles, simulated wallet balances, coupon calculations, and animated delivery map interfaces.

---

## 🚀 Key Features

1. **Geospatial Hyperlocal Search:** Scan for Kirana shops within an adjustable radius (10km default) using MongoDB's `$near` 2dsphere indexing and browser Geolocation coords.
2. **Four Distinct Role Portals:**
   - **Customer App:** Geolocation address scanning, Kirana store browsing, Blinkit-style quantity counters, wallet payments, coupon codes, and live tracking.
   - **Shop Owner Panel:** Manage catalog products, monitor low stock notifications, adjust availability, and claim incoming customer orders.
   - **Delivery Partner Dashboard:** Claim available orders, confirm shop pick-up, update delivery stage timelines, broadcast mock coordinates, and audit trip earnings.
   - **Platform Admin Center:** Approve/suspend shops, publish promo vouchers, manage registered users, and inspect Recharts platform statistics.
3. **Advanced Sandbox Offline Mode:** Direct frontend interceptor that activates if the backend server is offline. Preloads four sandbox users so you can test the entire checkout flow and simulated maps without running MongoDB!

---

## 📂 Repository Directory Tree

```
QuickKart/
├── server/                   # Node.js + Express + MongoDB + Socket.io Backend
│   ├── config/               # Database and Cloudinary configurations
│   ├── middleware/           # JWT authentications and Multer file upload handlers
│   ├── models/               # MongoDB Mongoose collection schemas
│   ├── controllers/          # Business logic controllers
│   ├── routes/               # Express API routing tables
│   ├── services/             # Socket.io connection and location broadcast service
│   ├── seed.js               # Database seeder preloaded with mock shops/products
│   ├── server.js             # Express app entrypoint
│   └── package.json
│
├── client/                   # Vite + React + Tailwind CSS Frontend
│   ├── src/
│   │   ├── components/       # Common layouts (Navbar, mobile BottomNav, layouts, cards)
│   │   ├── context/          # React Context API (Auth, Cart, Location, Themes)
│   │   ├── pages/            # 22 React views grouped into neat bundles
│   │   │   ├── CommonPages.jsx   # Landing, Login, Register, Profile
│   │   │   ├── CustomerPages.jsx # Dashboards, Carts, Wallets, Coupons, Live Maps
│   │   │   ├── MerchantPages.jsx # Kirana dashboards, Inventory quick-edits, Add items
│   │   │   ├── PartnerPages.jsx  # Rider dispatch board, earnings trip logs
│   │   │   └── AdminPages.jsx    # Portal approvals, Recharts performance graphs
│   │   ├── utils/            # Axios API instances and Haversine distance math
│   │   ├── App.jsx           # Routing tables and Provider bootstrappers
│   │   ├── index.css         # Tailwind directives and custom scrollbars/cards
│   │   └── main.jsx
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🛠️ Local Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) and [MongoDB](https://www.mongodb.com/) installed.

### 1. Backend Server Setup

```bash
# Navigate to the server folder
cd server

# Install backend dependencies
npm install

# Pre-populate MongoDB with mock users, approved grocery shop, products catalog and coupons
npm run seed

# Start the Express API server on http://localhost:5000
npm run dev
```

### 2. Frontend React Client Setup

```bash
# Open a new terminal and navigate to the client folder
cd client

# Install frontend dependencies
npm install

# Start the Vite local development server on http://localhost:5173
npm run dev
```

Open your browser to `http://localhost:5173` to browse the marketplace!

---

## 🌟 Quick Sandbox Quick Login Presets

If you are running the platform in **Offline Sandbox Mode**, use the following credentials on the login screen or click the quick-login preset cards to instantly explore role portals:

* **Customer:** `customer@quickkart.com` (Password: `customer123`)
* **Shop Owner:** `owner@quickkart.com` (Password: `owner123`)
* **Delivery Partner:** `driver@quickkart.com` (Password: `driver123`)
* **Admin:** `admin@quickkart.com` (Password: `admin123`)

---

## 🌐 Production Deployment Guide

### Frontend Deployment (Vercel)

Vite React applications deploy easily to Vercel:

1. Install Vercel CLI: `npm install -g vercel`.
2. Run `vercel` inside the `client/` folder.
3. Configure the environment variable `VITE_API_URL` pointing to your hosted Express production backend URL.

### Backend Deployment (Render / Railway)

Express backends can be hosted on Render or Railway:

1. Connect your GitHub repository to [Render](https://render.com/).
2. Select **Web Service**, set the Root Directory as `server`, and configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
3. Add the following **Environment Variables** in the Render console:
   - `MONGO_URI`: Your hosted MongoDB Atlas connection string.
   - `JWT_SECRET`: A strong token signing key.
   - `PORT`: `5000`.
