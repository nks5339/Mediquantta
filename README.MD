# Mediquantta Pharmaceutical E-commerce Platform

A full-stack e-commerce application for Mediquantta Pharmaceutical Private Limited, built with React and Node.js.

## 🏥 About Mediquantta

**MEDIQUANTTA Pharmaceutical Private Limited** is a WHO GMP certified pharmaceutical company, a division of Surge Pharmaceuticals (P) Ltd.

**Tagline:** "Ensure Better Health… Insure Better Life"

**Mission:** To provide innovative and world-class quality products to every fellow countryman.

**Vision:** To become an advanced technology & research-based pharmaceutical company and a prime contributor to a healthy India.

## 📋 Features

### Customer Features
- 🛍️ Browse pharmaceutical products by category
- 🔍 Advanced product search and filtering
- 🛒 Shopping cart management
- 💳 Secure checkout process
- 📦 Order tracking and history
- 👤 User authentication and profile management
- 📱 Responsive design for all devices
- 💊 Detailed product information with benefits and dosage
- ⭐ Featured products showcase
- 📧 Contact form for inquiries

### Product Categories
- **Liver Care** - Quantaliv
- **Gastro Care** - Quantacid DSR, QuantaRaft
- **Pain Management** - ULTYGESIC-P, ULTYGESIC-SP
- **Nutritional Supplements** - EnerGest, EnerGest Women, Queen B7, Queen XT, Queen DC
- **Allergy & Respiratory** - Cezin-M
- **Corticosteroids** - ULTYCORT-6

## 🛠️ Tech Stack

### Frontend
- React 18.2
- React Router DOM 6.20
- Axios for API calls
- React Toastify for notifications
- Framer Motion for animations
- React Icons
- Headless UI & Heroicons

### Backend
- Node.js
- Express.js
- CORS
- Body Parser
- Dotenv for environment variables

### Additional Tools
- JWT for authentication
- BCryptJS for password hashing
- Nodemailer for emails
- Multer for file uploads

## 📁 Project Structure

```
mediquantta-ecommerce/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── routes/
│   │   ├── products.js
│   │   ├── auth.js
│   │   ├── cart.js
│   │   ├── orders.js
│   │   └── company.js
│   ├── data/
│   │   ├── products.js
│   │   └── company.js
│   ├── models/
│   ├── middleware/
│   ├── config/
│   └── utils/
├── frontend/
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       ├── components/
│       │   ├── Navbar.js
│       │   ├── Footer.js
│       │   ├── ProductCard.js
│       │   ├── CategoryFilter.js
│       │   └── SearchBar.js
│       ├── pages/
│       │   ├── Home.js
│       │   ├── Products.js
│       │   ├── ProductDetail.js
│       │   ├── Cart.js
│       │   ├── Checkout.js
│       │   ├── About.js
│       │   ├── Contact.js
│       │   ├── Login.js
│       │   ├── Register.js
│       │   ├── Profile.js
│       │   └── Orders.js
│       ├── context/
│       │   ├── CartContext.js
│       │   └── AuthContext.js
│       ├── services/
│       │   └── api.js
│       └── utils/
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (optional, for production)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure your environment variables in `.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/mediquantta
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
STRIPE_SECRET_KEY=your_stripe_key
FRONTEND_URL=http://localhost:3000
```

5. Start the backend server:
```bash
npm start
# or for development with nodemon
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Products
- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/meta/categories` - Get all categories
- `GET /api/products/meta/featured` - Get featured products
- `GET /api/products/category/:category` - Get products by category

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile/:userId` - Get user profile
- `PUT /api/auth/profile/:userId` - Update user profile

### Cart
- `GET /api/cart/:userId` - Get user cart
- `POST /api/cart/:userId/add` - Add item to cart
- `PUT /api/cart/:userId/update` - Update cart item
- `DELETE /api/cart/:userId/remove/:productId` - Remove item from cart
- `DELETE /api/cart/:userId/clear` - Clear cart

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders/:orderId` - Get order by ID
- `PUT /api/orders/:orderId/status` - Update order status
- `PUT /api/orders/:orderId/cancel` - Cancel order

### Company
- `GET /api/company` - Get company information
- `GET /api/company/contact` - Get contact information
- `GET /api/company/therapeutic-areas` - Get therapeutic areas
- `POST /api/company/contact` - Submit contact form

## 🎨 Key Features Implementation

### Product Catalog
All 12 medicines are available with complete information:
- Product name and generic name
- Category and indication
- Price with discount
- Detailed description and benefits
- Dosage information
- Stock availability
- Prescription requirements

### Shopping Cart
- Add/remove products
- Update quantities
- Real-time total calculation
- Persistent cart storage
- Guest cart support

### Checkout Process
1. Review cart items
2. Enter shipping address
3. Select payment method
4. Order confirmation
5. Email notification

### User Authentication
- Registration with email verification
- Login with JWT tokens
- Protected routes
- User profile management
- Order history

## 🔒 Security Features

- Password hashing with BCrypt
- JWT token authentication
- Input validation
- SQL injection prevention
- XSS protection
- CORS configuration
- Environment variable protection

## 📱 Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🧪 Testing

### Backend Testing
```bash
cd backend
npm test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚢 Deployment

### Backend Deployment (Heroku)
```bash
heroku create mediquantta-api
git subtree push --prefix backend heroku master
```

### Frontend Deployment (Vercel)
```bash
cd frontend
vercel deploy
```

## 📞 Contact Information

**MEDIQUANTTA Pharmaceutical Private Limited**
- Email: mediquantta@gmail.com
- Phone: +91 7481954674
- Address: Office No-209, Wing-A, 2nd Floor, Crystal Square, Kondhwa Budruk, Pune-411048, Maharashtra, India

## 🤝 Contributing

This is a proprietary project for Mediquantta Pharmaceutical Private Limited.

## 📄 License

Copyright © 2024 Mediquantta Pharmaceutical Private Limited. All rights reserved.

## 🙏 Acknowledgments

- WHO GMP Certification
- Surge Pharmaceuticals (P) Ltd.
- All healthcare professionals and customers

## 📈 Future Enhancements

- [ ] Real-time inventory management
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] AI-powered product recommendations
- [ ] Prescription upload and verification
- [ ] Live chat support
- [ ] Loyalty program
- [ ] Blog section for health tips
- [ ] Doctor consultation booking

## 🐛 Known Issues

None at the moment. Please report any issues to mediquantta@gmail.com

## 💡 Notes for Developers

### Database Schema (For MongoDB Implementation)

```javascript
// User Schema
{
  name: String,
  email: String,
  password: String (hashed),
  phone: String,
  addresses: Array,
  role: String,
  createdAt: Date
}

// Product Schema
{
  name: String,
  genericName: String,
  category: String,
  price: Number,
  description: String,
  benefits: Array,
  dosage: String,
  inStock: Boolean,
  stockQuantity: Number,
  images: Array,
  featured: Boolean,
  prescriptionRequired: Boolean
}

// Order Schema
{
  orderId: String,
  userId: ObjectId,
  items: Array,
  total: Number,
  status: String,
  shippingAddress: Object,
  paymentMethod: String,
  orderDate: Date
}
```

### Environment Variables

Make sure to set all required environment variables before deploying to production.

### API Rate Limiting

Consider implementing rate limiting for production:
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

**Built with ❤️ for Mediquantta Pharmaceutical Private Limited**

*Ensure Better Health… Insure Better Life*