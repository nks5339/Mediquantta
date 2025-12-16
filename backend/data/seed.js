const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const medicinesData = require('./medicines.json');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/mediquantta');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing products
    console.log('🗑️  Clearing existing products...');
    await Product.deleteMany({});

    // Insert new products
    console.log('📦 Inserting medicine products...');
    const products = await Product.insertMany(medicinesData);
    console.log(`✅ ${products.length} products added successfully!`);

    console.log('\n📋 Seeded Products:');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.medicine_name} - ₹${product.price}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
