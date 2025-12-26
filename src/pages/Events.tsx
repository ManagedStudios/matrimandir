import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';

export const Events = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-deep-saffron border-b pb-4">EVENTS</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Durgapuja */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="h-48 bg-gradient-to-r from-warm-red to-bengal-red flex items-center justify-center">
            <h2 className="text-3xl font-bold text-white text-center px-4">Durgapuja 2025</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center text-gray-500 text-sm mb-4">
              <Calendar className="w-4 h-4 mr-2" />
              <span>Autumn 2025</span>
            </div>
            <p className="text-gray-700 mb-6">
              বোধন থেকে বিসর্জন, রইল সবার শারদীয় নিমন্ত্রণ। Join us for the grand celebration of Durgapuja in Munich.
            </p>
            <Link to="/events/durgapuja" className="flex items-center text-warm-red font-bold hover:underline">
              View Details & Register <ChevronRight size={16} />
            </Link>
          </div>
        </div>

        {/* Surya Namaskar */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="h-48 bg-gradient-to-r from-warm-yellow to-orange-400 flex items-center justify-center">
            <h2 className="text-3xl font-bold text-white text-center px-4">Surya Namaskar Marathon</h2>
          </div>
          <div className="p-6">
            <div className="flex items-center text-gray-500 text-sm mb-4">
              <Calendar className="w-4 h-4 mr-2" />
              <span>September - October</span>
            </div>
            <p className="text-gray-700 mb-6">
              A challenge to reach 10,000 rounds of Surya Namaskar collectively. Join the marathon for health and harmony.
            </p>
            <Link to="/events/surya-namaskar" className="flex items-center text-warm-orange font-bold hover:underline">
              Join the Challenge <ChevronRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
