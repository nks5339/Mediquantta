# MEDIQUANTTA E-Commerce Application

## 🚀 Quick Start Guide

### First Time Setup

1. **Run the Setup Script** (only needed once):
   ```
   Double-click: setup.bat
   ```
   OR from command prompt:
   ```
   setup.bat
   ```

   This will:
   - Install all backend dependencies
   - Install all frontend dependencies
   - Start MongoDB if not running
   - Seed the database with 12 medicine products

### Starting the Application

2. **Run the Start Script**:
   ```
   Double-click: start-app.bat
   ```
   OR from command prompt:
   ```
   start-app.bat
   ```

   This will:
   - Check MongoDB service
   - Start backend server on http://localhost:5000
   - Start frontend server on http://localhost:3000
   - Open two terminal windows (one for each server)

3. **Access the Application**:
   - Open your browser and go to: **http://localhost:3000**

### Stopping the Application

4. **Run the Stop Script**:
   ```
   Double-click: stop-app.bat
   ```
   OR from command prompt:
   ```
   stop-app.bat
   ```

   OR simply close the two terminal windows that were opened.

---

## 📁 Project Structure

```
mediquantta_ecom/
├── backend/              # Express.js API server
│   ├── config/          # Database configuration
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── data/            # Seed data
│   └── server.js        # Entry point
├── frontend/            # React application
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # State management
│   │   ├── pages/       # Page components
│   │   └── services/    # API services
│   └── public/          # Static files
├── setup.bat           # First-time setup script
├── start-app.bat       # Start application script
├── stop-app.bat        # Stop application script
└── START_HERE.md       # This file
```

---

## 🛠️ Manual Setup (Alternative Method)

If you prefer to run commands manually:

### Backend Setup
```bash
# Navigate to backend folder
cd D:\PAPA_COMPANY\mediquantta_ecom\backend

# Install dependencies
npm install

# Seed database (first time only)
npm run seed

# Start backend server
npm run dev
```

### Frontend Setup (in a new terminal)
```bash
# Navigate to frontend folder
cd D:\PAPA_COMPANY\mediquantta_ecom\frontend

# Install dependencies
npm install

# Start frontend server
npm start
```

---

## 🌐 Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

---

## 🔑 Features

### User Features
- ✅ User Registration & Login
- ✅ Browse Products with Search & Filters
- ✅ Product Details Page
- ✅ Shopping Cart Management
- ✅ Order Placement & Tracking
- ✅ User Profile Management
- ✅ Order History

### Product Categories
- Liver Care
- Anti-Inflammatory
- Women's Health
- Pain Relief
- Digestive Health
- And more...

### Admin Features
- JWT-based Authentication
- Order Status Management
- Inventory Tracking

---

## 📦 Technologies Used

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React 18
- React Router v6
- Axios for API calls
- Tailwind CSS
- React Icons
- React Toastify for notifications
- Context API for state management

---

## 💳 Payment Methods

- Cash on Delivery (COD)
- Online Payment (Credit/Debit Cards, UPI, Net Banking)

---

## 🧪 Testing the Application

1. **Register a New User**:
   - Go to http://localhost:3000/register
   - Fill in your details
   - Submit the form

2. **Browse Products**:
   - Click on "Products" in the navigation
   - Use search and filters
   - Click on any product to view details

3. **Add to Cart**:
   - Click "Add to Cart" on product cards
   - View cart from the cart icon in navbar

4. **Place an Order**:
   - Go to cart and click "Proceed to Checkout"
   - Fill in shipping address
   - Select payment method
   - Place order

5. **View Orders**:
   - Click on your profile dropdown
   - Select "My Orders"
   - View order status and details

---

## 🗄️ Database

### Seeded Products (12 Medicines)
1. Quantaliv - ₹450 (Liver Care)
2. ULTYCORT-6 - ₹280 (Anti-Inflammatory)
3. Queen XT - ₹320 (Iron Supplement)
4. EnerGest Women - ₹550 (Women's Health)
5. Queen B7 - ₹380 (Biotin Supplement)
6. Queen DC - ₹420 (Digestive Health)
7. EnerGest Tablet - ₹340 (Multivitamin)
8. QuantaRaft - ₹180 (Antacid)
9. Quantacid DSR - ₹220 (Digestive Health)
10. ULTYGESIC-P - ₹150 (Pain Relief)
11. ULTYGESIC-SP - ₹180 (Pain Relief)
12. Cezin-M - ₹240 (Cold & Flu)

---

## ⚙️ Environment Variables

### Backend (.env)
Already configured in `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mediquantta
JWT_SECRET=mediquantta_secret_key_2024_change_in_production
JWT_EXPIRE=30d
```

---

## 🐛 Troubleshooting

### MongoDB Not Starting
```bash
# Check if MongoDB service exists
sc query MongoDB

# Start MongoDB manually
net start MongoDB
```

### Port Already in Use
```bash
# Check what's using port 5000
netstat -ano | findstr :5000

# Check what's using port 3000
netstat -ano | findstr :3000

# Use stop-app.bat to kill processes
stop-app.bat
```

### Dependencies Issues
```bash
# Delete node_modules and reinstall
cd backend
rmdir /s node_modules
npm install

cd ../frontend
rmdir /s node_modules
npm install
```

### Database Issues
```bash
# Re-seed the database
cd backend
npm run seed
```

---

## 📞 Support

For issues or questions:
- Email: mediquantta@gmail.com
- Phone: +91 7481954674

---

## 🎯 Company Information

**MEDIQUANTTA Pharmaceutical Private Limited**

A division of Surge Pharmaceuticals (P) Ltd.

**Tagline**: "Ensure Better Health… Insure Better Life"

**Certification**: WHO GMP Certified

**Address**:
Office No-209, Wing-A, 2nd Floor,
Crystal Square, Kondhwa Budruk,
Pune-411048, Maharashtra, India

**Core Values**: Quality | Reliability | Trust | Consistency | Innovation

---

## 📝 Notes

- Free shipping on orders above ₹500
- GST (18%) applied on all orders
- Some medicines require prescription
- Default shipping fee: ₹50 (waived for orders > ₹500)

---

**© 2024 MEDIQUANTTA Pharmaceutical Private Limited. All rights reserved.**
