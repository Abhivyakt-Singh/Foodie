import React from 'react';
import Hero from '../components/Hero';
import FeaturedFoods from '../components/FeaturedFoods';
import FoodCategories from '../components/FoodCategories';
import CallToAction from '../components/CallToAction';
import { foodItems, categories } from '../data/mockData';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <FoodCategories categories={categories} />
      <FeaturedFoods foodItems={foodItems} />
      <CallToAction />
    </div>
  );
};

export default Home;