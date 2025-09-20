import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const { isAuthenticated, user, logout } = useAuth();

  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-orange-500 flex items-center">
          <span className="text-orange-600">Tasty</span>
          <span className="text-gray-800">Eats</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-700 hover:text-orange-500 transition-colors">
            Home
          </Link>
          <Link to="/menu" className="text-gray-700 hover:text-orange-500 transition-colors">
            Menu
          </Link>
          <Link to="/about" className="text-gray-700 hover:text-orange-500 transition-colors">
            About
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-orange-500 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Desktop User Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-orange-500">
                <User size={20} className="mr-1" />
                <span className="text-sm font-medium">{user?.name}</span>
              </button>
              <div className="absolute right-0 w-48 py-2 mt-2 bg-white rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50">Profile</Link>
                <Link to="/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-orange-50">Orders</Link>
                <button 
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-orange-50"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="text-gray-700 hover:text-orange-500 transition-colors flex items-center">
              <User size={20} className="mr-1" />
              <span>Login</span>
            </Link>
          )}
          
          <Link to="/cart" className="relative text-gray-700 hover:text-orange-500 transition-colors">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-4 md:hidden">
          <Link to="/cart" className="relative text-gray-700">
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white px-4 py-2 shadow-inner">
          <nav className="flex flex-col space-y-3">
            <Link to="/" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link to="/menu" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
              Menu
            </Link>
            <Link to="/about" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link to="/contact" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/profile" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
                  Profile
                </Link>
                <Link to="/orders" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
                  Orders
                </Link>
                <button 
                  onClick={() => {
                    logout();
                    setIsMenuOpen(false);
                  }}
                  className="text-left text-gray-700 py-2 hover:text-orange-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="text-gray-700 py-2 hover:text-orange-500" onClick={() => setIsMenuOpen(false)}>
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;