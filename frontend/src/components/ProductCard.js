import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaShoppingCart } from 'react-icons/fa';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.error('Please login to add items to cart');
      navigate('/login');
      return;
    }

    await addToCart(product._id, 1);
  };

  return (
    <Link to={`/products/${product._id}`} className="block">
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
        {/* Product Image */}
        <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {product.medicine_name}
            </div>
            {product.prescriptionRequired && (
              <span className="inline-block bg-red-100 text-red-600 text-xs px-2 py-1 rounded">
                Prescription Required
              </span>
            )}
          </div>
        </div>

        {/* Product Details */}
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
            {product.medicine_name}
          </h3>

          <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-grow">
            {product.specifications}
          </p>

          {/* Category */}
          <div className="mb-3">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {product.category}
            </span>
          </div>

          {/* Price and Stock */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-2xl font-bold text-blue-600">
                ₹{product.price}
              </span>
            </div>
            <div>
              {product.stock > 0 ? (
                <span className="text-green-600 text-sm">In Stock</span>
              ) : (
                <span className="text-red-600 text-sm">Out of Stock</span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md transition ${
                product.stock > 0
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <FaShoppingCart />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
