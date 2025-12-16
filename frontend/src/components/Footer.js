import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">MEDIQUANTTA</h3>
            <p className="text-gray-300 text-sm mb-2">
              A division of Surge Pharmaceuticals (P) Ltd.
            </p>
            <p className="text-gray-300 text-sm mb-4">
              WHO GMP Certified Company
            </p>
            <p className="text-blue-300 italic text-sm">
              "Ensure Better Health… Insure Better Life"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-300 hover:text-white transition">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-xl font-bold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/orders" className="text-gray-300 hover:text-white transition">
                  My Orders
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-300 hover:text-white transition">
                  Shopping Cart
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-gray-300 hover:text-white transition">
                  My Account
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition">
                  Help & FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <div className="space-y-3 text-gray-300 text-sm">
              <div className="flex items-start">
                <FaMapMarkerAlt className="mr-2 mt-1 flex-shrink-0" />
                <p>
                  Office No-209, Wing-A, 2nd Floor,<br />
                  Crystal Square, Kondhwa Budruk,<br />
                  Pune-411048, Maharashtra, India
                </p>
              </div>
              <div className="flex items-center">
                <FaPhone className="mr-2 flex-shrink-0" />
                <a href="tel:+917481954674" className="hover:text-white">
                  +91 7481954674
                </a>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-2 flex-shrink-0" />
                <a href="mailto:mediquantta@gmail.com" className="hover:text-white">
                  mediquantta@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>
            &copy; {new Date().getFullYear()} MEDIQUANTTA Pharmaceutical Private Limited. All rights reserved.
          </p>
          <p className="mt-2">
            Quality | Reliability | Trust | Consistency | Innovation
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
