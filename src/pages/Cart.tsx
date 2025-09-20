import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login?redirect=checkout');
    }
  };
  
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="flex justify-center mb-4">
              <ShoppingBag size={64} className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <Link 
              to="/menu" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium transition-colors inline-flex items-center"
            >
              Browse Menu
              <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Your Cart</h1>
          <p className="text-gray-600 mt-2">{cartItems.length} items in your cart</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                {cartItems.map(item => (
                  <div key={item.foodItem.id} className="flex flex-col sm:flex-row items-start sm:items-center py-4 border-b border-gray-200 last:border-0">
                    <div className="h-20 w-20 rounded-md overflow-hidden flex-shrink-0 mr-4">
                      <img 
                        src={item.foodItem.image} 
                        alt={item.foodItem.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-grow mt-2 sm:mt-0">
                      <Link to={`/food/${item.foodItem.id}`} className="text-lg font-medium text-gray-800 hover:text-orange-500 transition-colors">
                        {item.foodItem.name}
                      </Link>
                      <p className="text-gray-500 text-sm">{item.foodItem.category}</p>
                      <p className="text-orange-500 font-medium mt-1">${item.foodItem.price.toFixed(2)}</p>
                    </div>
                    
                    <div className="flex items-center mt-4 sm:mt-0">
                      <button
                        onClick={() => updateQuantity(item.foodItem.id, item.quantity - 1)}
                        className="p-1 rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="mx-3 w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.foodItem.id, item.quantity + 1)}
                        className="p-1 rounded-full border border-gray-300 text-gray-500 hover:bg-gray-100"
                      >
                        <Plus size={16} />
                      </button>
                      
                      <button
                        onClick={() => removeFromCart(item.foodItem.id)}
                        className="ml-6 text-red-500 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="bg-gray-50 px-6 py-4">
                <Link to="/menu" className="text-orange-500 hover:text-orange-600 font-medium transition-colors flex items-center">
                  <ArrowRight size={16} className="mr-2 transform rotate-180" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>$2.99</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>${(getCartTotal() * 0.08).toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>Total</span>
                    <span>${(getCartTotal() + 2.99 + getCartTotal() * 0.08).toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <button
                  onClick={handleCheckout}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-medium transition-colors flex items-center justify-center"
                >
                  Proceed to Checkout
                  <ArrowRight size={18} className="ml-2" />
                </button>
              </div>
              
              <div className="mt-4 text-center text-sm text-gray-500">
                <p className="mb-2">We accept:</p>
                <div className="flex justify-center space-x-2">
                  <div className="w-12 h-8 bg-gray-200 rounded"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded"></div>
                  <div className="w-12 h-8 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;