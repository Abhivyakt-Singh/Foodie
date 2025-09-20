import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FoodItem } from '../types';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  food: FoodItem;
}

const FoodCard: React.FC<FoodCardProps> = ({ food }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/food/${food.id}`}>
        <div className="h-48 overflow-hidden">
          <img 
            src={food.image} 
            alt={food.name} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <div className="flex justify-between items-start">
          <Link to={`/food/${food.id}`} className="block">
            <h3 className="text-lg font-semibold text-gray-800 hover:text-orange-500 transition-colors">
              {food.name}
            </h3>
          </Link>
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
            ${food.price.toFixed(2)}
          </span>
        </div>
        
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {food.description}
        </p>
        
        <div className="flex items-center mt-2">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm font-medium text-gray-700 ml-1">{food.rating}</span>
          </div>
          <span className="text-xs text-gray-500 ml-2">({food.reviews} reviews)</span>
          {food.popular && (
            <span className="ml-auto text-xs bg-orange-100 text-orange-800 px-2 py-0.5 rounded-full font-medium">
              Popular
            </span>
          )}
        </div>
        
        <button 
          onClick={() => addToCart(food)}
          className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md font-medium transition-colors flex items-center justify-center"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FoodCard;