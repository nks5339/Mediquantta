# MEDIQUANTTA E-Commerce - Complete Setup Guide

## Project Status: Backend 100% Complete | Frontend 60% Complete

### ✅ What's Been Built

#### Backend (Complete)
- ✅ MongoDB Models (Product, User, Cart, Order)
- ✅ API Routes for Products, Auth, Cart, Orders, Company
- ✅ JWT Authentication & Authorization
- ✅ Seed data for 12 medicines
- ✅ Company information endpoints

#### Frontend (Partial)
- ✅ API Service Layer (axios configured)
- ✅ AuthContext & CartContext (state management)
- ✅ Navbar Component (with cart badge)
- ✅ Footer Component (with company info)
- ✅ ProductCard Component

### 🚀 Quick Start Instructions

#### 1. Start MongoDB
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

#### 2. Seed the Database
```bash
cd D:\mediquantta-ecommerce\backend
npm run seed
```

Expected output: "✅ 12 products added successfully!"

#### 3. Start Backend Server
```bash
cd D:\mediquantta-ecommerce\backend
npm run dev
```

Server runs at: http://localhost:5000

#### 4. Install Frontend Dependencies
```bash
cd D:\mediquantta-ecommerce\frontend
npm install
```

#### 5. Start Frontend (After completing remaining files)
```bash
cd D:\mediquantta-ecommerce\frontend
npm start
```

Frontend runs at: http://localhost:3000

### 📝 Remaining Frontend Files to Create

You need to create these page files in `frontend/src/pages/`:

1. **Home.js** - Homepage with featured products
2. **Products.js** - Product listing with search/filter
3. **ProductDetail.js** - Single product view
4. **Cart.js** - Shopping cart
5. **Checkout.js** - Order placement
6. **Login.js** - User login
7. **Register.js** - User registration
8. **About.js** - Company information
9. **Contact.js** - Contact form
10. **Orders.js** - Order history
11. **Profile.js** - User profile

And update:
- **App.js** - Main component with React Router
- **index.js** - Entry point
- **index.css** - Tailwind CSS setup

### 🎨 Frontend File Templates

I recommend using a React component generator or creating simple templates for each page following this pattern:

```javascript
// Example: Home.js
import React, { useState, useEffect } from 'react';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await productAPI.getFeaturedProducts();
      setFeaturedProducts(response.data.products);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Featured Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {featuredProducts.map(product => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;
```

### 📦 API Endpoints Available

#### Products
- GET `/api/products` - All products
- GET `/api/products/:id` - Single product
- GET `/api/products/meta/featured` - Featured products
- GET `/api/products/meta/categories` - Categories

#### Authentication
- POST `/api/auth/register` - Register
- POST `/api/auth/login` - Login
- GET `/api/auth/profile` - Get profile (requires token)
- PUT `/api/auth/profile` - Update profile (requires token)

#### Cart (All require authentication)
- GET `/api/cart` - Get cart
- POST `/api/cart/add` - Add to cart
- PUT `/api/cart/update` - Update quantity
- DELETE `/api/cart/remove/:productId` - Remove item
- DELETE `/api/cart/clear` - Clear cart

#### Orders (All require authentication)
- POST `/api/orders` - Create order
- GET `/api/orders/my-orders` - User's orders
- GET `/api/orders/:id` - Single order
- PUT `/api/orders/:id/cancel` - Cancel order

#### Company
- GET `/api/company` - Company info
- GET `/api/company/contact` - Contact info
- GET `/api/company/about` - About info
- POST `/api/company/contact` - Submit contact form

### 🔑 Environment Variables

Backend `.env` file is already created with:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mediquantta
JWT_SECRET=mediquantta_secret_key_2024_change_in_production
JWT_EXPIRE=30d
```

### 🧪 Testing the Backend

Test API endpoints using:
- Postman
- Thunder Client (VS Code extension)
- cURL commands

Example:
```bash
# Get all products
curl http://localhost:5000/api/products

# Register a user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### 📚 Next Steps

1. Complete the remaining page components
2. Set up Tailwind CSS in index.css
3. Configure React Router in App.js
4. Test the full application flow
5. Add error handling and loading states
6. Deploy to production

### 💡 Tips

- All authentication uses JWT tokens stored in localStorage
- Cart is synced with backend when user is logged in
- Product images use placeholder gradients (can be replaced with real images)
- Prescription required medicines have a badge indicator
- Free shipping applies for orders above ₹500
- GST is calculated at 18%

