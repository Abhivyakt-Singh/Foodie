import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import FoodCard from './FoodCard';
import { FoodItem } from '../types';

interface FeaturedFoodsProps {
  foodItems: FoodItem[];
}

const FeaturedFoods: React.FC<FeaturedFoodsProps> = ({ foodItems }) => {
  const popularItems = foodItems.filter(item => item.popular).slice(0, 4);
  
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Popular Dishes</h2>
            <p className="text-gray-600 mt-1">Our most ordered dishes that you might like</p>
          </div>
          <Link 
            to="/menu" 
            className="flex items-center text-orange-500 hover:text-orange-600 font-medium transition-colors"
          >
            View All
            <ChevronRight size={18} className="ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularItems.map(food => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedFoods;