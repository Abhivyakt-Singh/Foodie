import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Clock, Plus, Minus, Heart, Share2 } from 'lucide-react';
import { foodItems } from '../data/mockData';
import { useCart } from '../context/CartContext';
import FoodCard from '../components/FoodCard';

const FoodDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  
  const food = foodItems.find(item => item.id === id);
  const relatedFoods = foodItems
    .filter(item => item.category === food?.category && item.id !== id)
    .slice(0, 4);
  
  if (!food) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Food item not found</h2>
        <p className="text-gray-600 mb-6">The food item you're looking for doesn't exist or has been removed.</p>
        <button 
          onClick={() => navigate('/menu')}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md font-medium transition-colors"
        >
          Back to Menu
        </button>
      </div>
    );
  }
  
  const incrementQuantity = () => setQuantity(q => q + 1);
  const decrementQuantity = () => setQuantity(q => Math.max(1, q - 1));
  
  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(food);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="h-80 md:h-auto overflow-hidden">
              <img 
                src={food.image} 
                alt={food.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-6 md:p-8 flex flex-col">
              <h1 className="text-3xl font-bold text-gray-800">{food.name}</h1>
              
              <div className="flex items-center mt-2">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="text-gray-700 ml-1 font-medium">{food.rating}</span>
                </div>
                <span className="text-gray-500 mx-2">|</span>
                <span className="text-gray-500">{food.reviews} reviews</span>
                <span className="text-gray-500 mx-2">|</span>
                <span className="text-gray-500">{food.category}</span>
              </div>
              
              <p className="text-gray-600 mt-4">{food.description}</p>
              
              <div className="flex items-center mt-6">
                <Clock size={18} className="text-gray-500 mr-2" />
                <span className="text-gray-500">Delivery in 30-45 minutes</span>
              </div>
              
              <div className="flex items-center mt-6 justify-between">
                <span className="text-2xl font-bold text-orange-500">${food.price.toFixed(2)}</span>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={decrementQuantity}
                    className="bg-gray-200 text-gray-700 p-2 rounded-full hover:bg-gray-300 transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-gray-800 font-medium w-8 text-center">{quantity}</span>
                  <button
                    onClick={incrementQuantity}
                    className="bg-gray-200 text-gray-700 p-2 rounded-full hover:bg-gray-300 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 mt-8">
                <button 
                  onClick={handleAddToCart}
                  className="flex-grow bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-md font-medium transition-colors"
                >
                  Add to Cart
                </button>
                <button className="p-3 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-100 transition-colors">
                  <Heart size={20} />
                </button>
                <button className="p-3 border border-gray-300 rounded-md text-gray-600 hover:bg-gray-100 transition-colors">
                  <Share2 size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Foods */}
        {relatedFoods.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">You might also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedFoods.map(food => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDetail;