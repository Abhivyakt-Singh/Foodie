import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Award, Truck } from 'lucide-react';

const CallToAction: React.FC = () => {
  return (
    <section className="py-16 bg-orange-500 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Hungry? We've got you covered with the best food in town!
            </h2>
            <p className="mt-4 text-orange-100 text-lg">
              Get your favorite dishes delivered to your doorstep with just a few clicks. Fast, reliable, and delicious - that's our promise to you.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link 
                to="/menu" 
                className="bg-white text-orange-600 hover:bg-orange-50 px-6 py-3 rounded-md font-medium transition-colors inline-flex items-center justify-center"
              >
                Order Now
              </Link>
              <Link 
                to="/download" 
                className="bg-transparent border border-white text-white hover:bg-white/10 px-6 py-3 rounded-md font-medium transition-colors inline-flex items-center justify-center"
              >
                Download App
              </Link>
            </div>
            
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center">
                <Clock className="h-6 w-6 mr-2 text-orange-200" />
                <span className="text-orange-100">Fast Delivery</span>
              </div>
              <div className="flex items-center">
                <Award className="h-6 w-6 mr-2 text-orange-200" />
                <span className="text-orange-100">Quality Food</span>
              </div>
              <div className="flex items-center">
                <Truck className="h-6 w-6 mr-2 text-orange-200" />
                <span className="text-orange-100">Free Shipping</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -top-4 -left-4 bg-orange-400 w-24 h-24 rounded-full opacity-50"></div>
            <div className="absolute -bottom-4 -right-4 bg-orange-400 w-32 h-32 rounded-full opacity-50"></div>
            <img 
              src="https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="Delicious Food" 
              className="rounded-lg shadow-xl z-10 relative"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;