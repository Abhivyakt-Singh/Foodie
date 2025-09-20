import React from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[500px] sm:h-[600px] bg-gradient-to-r from-orange-50 to-orange-100">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-orange-200 opacity-50"></div>
        <div className="absolute top-1/2 -left-12 w-40 h-40 rounded-full bg-orange-200 opacity-40"></div>
        <div className="absolute bottom-12 right-1/4 w-20 h-20 rounded-full bg-orange-300 opacity-30"></div>
      </div>
      
      <div className="container mx-auto px-4 h-full flex flex-col md:flex-row items-center justify-between relative z-10">
        <div className="text-center md:text-left md:w-1/2 mt-12 md:mt-0">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
            Delicious Food <span className="text-orange-500">Delivered</span> To Your Door
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-md mx-auto md:mx-0">
            Order your favorite meals from the best restaurants in town and enjoy them in the comfort of your home.
          </p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link 
              to="/menu" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium transition-colors shadow-md hover:shadow-lg"
            >
              Order Now
            </Link>
            <Link 
              to="/about" 
              className="bg-white hover:bg-gray-100 text-gray-800 border border-gray-300 px-6 py-3 rounded-full font-medium transition-colors"
            >
              Learn More
            </Link>
          </div>

          <div className="mt-8 relative max-w-md mx-auto md:mx-0">
            <input 
              type="text"
              placeholder="Search for food..."
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        
        <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <img 
            src="https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
            alt="Delicious Food" 
            className="w-full max-w-md rounded-lg shadow-2xl object-cover h-[300px] md:h-[400px]"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;