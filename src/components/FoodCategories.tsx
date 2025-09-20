import React from 'react';
import { Category } from '../types';
import CategoryCard from './CategoryCard';

interface FoodCategoriesProps {
  categories: Category[];
}

const FoodCategories: React.FC<FoodCategoriesProps> = ({ categories }) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-800">Explore Categories</h2>
          <p className="text-gray-600 mt-2">Discover food from your favorite categories</p>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map(category => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodCategories;