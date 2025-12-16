const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    medicine_name: {
      type: String,
      required: [true, 'Medicine name is required'],
      trim: true,
      unique: true
    },
    specifications: {
      type: String,
      required: [true, 'Specifications are required'],
      trim: true
    },
    description: {
      type: String,
      trim: true,
      default: ''
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
      default: 0
    },
    stock: {
      type: Number,
      required: true,
      min: [0, 'Stock cannot be negative'],
      default: 100
    },
    category: {
      type: String,
      enum: ['Tablet', 'Capsule', 'Suspension', 'Syrup', 'Injection', 'Other'],
      default: 'Other'
    },
    images: [{
      type: String,
      default: '/images/default-product.jpg'
    }],
    prescriptionRequired: {
      type: Boolean,
      default: true
    },
    manufacturer: {
      type: String,
      default: 'MEDIQUANTTA Pharmaceutical Private Limited'
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    numReviews: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

// Index for search functionality
productSchema.index({ medicine_name: 'text', specifications: 'text', description: 'text' });

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
