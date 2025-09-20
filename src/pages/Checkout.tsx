import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, MapPin, Clock, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

type DeliveryOption = 'standard' | 'express';
type PaymentMethod = 'card' | 'paypal' | 'cash';

const Checkout: React.FC = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [address, setAddress] = useState('');
  const [deliveryOption, setDeliveryOption] = useState<DeliveryOption>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  const deliveryFee = deliveryOption === 'standard' ? 2.99 : 5.99;
  const tax = getCartTotal() * 0.08;
  const total = getCartTotal() + deliveryFee + tax;
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address) {
      alert('Please enter a delivery address');
      return;
    }
    
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      clearCart();
      setOrderPlaced(true);
      setLoading(false);
    }, 2000);
  };
  
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle size={64} className="text-green-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            Your order has been placed successfully. You will receive a confirmation email shortly.
          </p>
          <button 
            onClick={() => navigate('/orders')}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-medium transition-colors"
          >
            View Orders
          </button>
          <button 
            onClick={() => navigate('/')}
            className="w-full mt-3 bg-transparent text-orange-500 hover:bg-orange-50 py-3 rounded-md font-medium transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
          <p className="text-gray-600 mt-2">Complete your order by providing the information below</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit}>
              {/* Delivery Address */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <MapPin size={20} className="mr-2 text-orange-500" />
                  Delivery Address
                </h2>
                
                <div className="mb-4">
                  <label htmlFor="address" className="block text-gray-700 text-sm font-medium mb-2">
                    Address
                  </label>
                  <textarea 
                    id="address"
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="block w-full py-3 px-4 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Enter your full address"
                  />
                </div>
              </div>
              
              {/* Delivery Options */}
              <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <Truck size={20} className="mr-2 text-orange-500" />
                  Delivery Options
                </h2>
                
                <div className="space-y-4">
                  <div className="relative border border-gray-300 rounded-md p-4 hover:border-orange-500 transition-colors cursor-pointer">
                    <input 
                      type="radio" 
                      id="standard" 
                      name="deliveryOption" 
                      className="hidden"
                      checked={deliveryOption === 'standard'}
                      onChange={() => setDeliveryOption('standard')}
                    />
                    <label htmlFor="standard" className="cursor-pointer flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-800">Standard Delivery</p>
                        <p className="text-sm text-gray-600">Delivery within 30-45 minutes</p>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium text-orange-500">$2.99</span>
                        <div className={`ml-3 h-6 w-6 rounded-full border flex items-center justify-center ${deliveryOption === 'standard' ? 'border-orange-500' : 'border-gray-400'}`}>
                          {deliveryOption === 'standard' && <div className="h-3 w-3 bg-orange-500 rounded-full"></div>}
                        </div>
                      </div>
                    </label>
                  </div>
                  
                  <div className="relative border border-gray-300 rounded-md p-4 hover:border-orange-500 transition-colors cursor-pointer">
                    <input 
                      type="radio" 
                      id="express" 
                      name="deliveryOption" 
                      className="hidden"
                      checked={deliveryOption === 'express'}
                      onChange={() => setDeliveryOption('express')}
                    />
                    <label htmlFor="express" className="cursor-pointer flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-800">Express Delivery</p>
                        <p className="text-sm text-gray-600">Delivery within 15-25 minutes</p>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium text-orange-500">$5.99</span>
                        <div className={`ml-3 h-6 w-6 rounded-full border flex items-center justify-center ${deliveryOption === 'express' ? 'border-orange-500' : 'border-gray-400'}`}>
                          {deliveryOption === 'express' && <div className="h-3 w-3 bg-orange-500 rounded-full"></div>}
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
              
              {/* Payment Method */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                  <CreditCard size={20} className="mr-2 text-orange-500" />
                  Payment Method
                </h2>
                
                <div className="space-y-4">
                  <div className="relative border border-gray-300 rounded-md p-4 hover:border-orange-500 transition-colors cursor-pointer">
                    <input 
                      type="radio" 
                      id="card" 
                      name="paymentMethod" 
                      className="hidden"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <label htmlFor="card" className="cursor-pointer flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-10 h-6 bg-gray-200 rounded mr-3"></div>
                        <p className="font-medium text-gray-800">Credit/Debit Card</p>
                      </div>
                      <div className={`h-6 w-6 rounded-full border flex items-center justify-center ${paymentMethod === 'card' ? 'border-orange-500' : 'border-gray-400'}`}>
                        {paymentMethod === 'card' && <div className="h-3 w-3 bg-orange-500 rounded-full"></div>}
                      </div>
                    </label>
                  </div>
                  
                  <div className="relative border border-gray-300 rounded-md p-4 hover:border-orange-500 transition-colors cursor-pointer">
                    <input 
                      type="radio" 
                      id="paypal" 
                      name="paymentMethod" 
                      className="hidden"
                      checked={paymentMethod === 'paypal'}
                      onChange={() => setPaymentMethod('paypal')}
                    />
                    <label htmlFor="paypal" className="cursor-pointer flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-10 h-6 bg-gray-200 rounded mr-3"></div>
                        <p className="font-medium text-gray-800">PayPal</p>
                      </div>
                      <div className={`h-6 w-6 rounded-full border flex items-center justify-center ${paymentMethod === 'paypal' ? 'border-orange-500' : 'border-gray-400'}`}>
                        {paymentMethod === 'paypal' && <div className="h-3 w-3 bg-orange-500 rounded-full"></div>}
                      </div>
                    </label>
                  </div>
                  
                  <div className="relative border border-gray-300 rounded-md p-4 hover:border-orange-500 transition-colors cursor-pointer">
                    <input 
                      type="radio" 
                      id="cash" 
                      name="paymentMethod" 
                      className="hidden"
                      checked={paymentMethod === 'cash'}
                      onChange={() => setPaymentMethod('cash')}
                    />
                    <label htmlFor="cash" className="cursor-pointer flex justify-between items-center">
                      <div className="flex items-center">
                        <div className="w-10 h-6 bg-gray-200 rounded mr-3"></div>
                        <p className="font-medium text-gray-800">Cash on Delivery</p>
                      </div>
                      <div className={`h-6 w-6 rounded-full border flex items-center justify-center ${paymentMethod === 'cash' ? 'border-orange-500' : 'border-gray-400'}`}>
                        {paymentMethod === 'cash' && <div className="h-3 w-3 bg-orange-500 rounded-full"></div>}
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </form>
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                {cartItems.map(item => (
                  <div key={item.foodItem.id} className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="text-gray-600 mr-2">{item.quantity}x</span>
                      <span className="text-gray-800">{item.foodItem.name}</span>
                    </div>
                    <span className="font-medium">${(item.foodItem.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery Fee</span>
                  <span>${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-medium transition-colors ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </div>
              
              <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                <Clock size={16} className="mr-2" />
                <span>Estimated delivery time: {deliveryOption === 'standard' ? '30-45' : '15-25'} minutes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;