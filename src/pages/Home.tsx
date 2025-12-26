import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-deep-saffron to-warm-yellow text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to Matri Mandir Munich</h1>
          <p className="text-xl md:text-2xl mb-8">মাতৃমন্দির সাংস্কৃতিক সংঘ, মিউনিখ</p>
          <div className="flex justify-center gap-4">
            <Link to="/events" className="bg-white text-deep-saffron font-bold py-3 px-6 rounded-full hover:bg-orange-50 transition-colors">
              Upcoming Events
            </Link>
            <Link to="/membership" className="bg-transparent border-2 border-white text-white font-bold py-3 px-6 rounded-full hover:bg-white/10 transition-colors">
              Become a Member
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-deep-saffron">
            <h2 className="text-2xl font-bold mb-4 text-deep-saffron">Our Mission</h2>
            <p className="text-gray-700">
              Promoting inherent values, traditions, heritages, and cultural activities in Munich, enhancing friendship and bonding.
            </p>
            <Link to="/about" className="mt-4 inline-block text-deep-saffron font-semibold hover:underline">Read More →</Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-warm-red">
            <h2 className="text-2xl font-bold mb-4 text-warm-red">Durgapuja 2025</h2>
            <p className="text-gray-700">
              Join us for the grand celebration. Registration is open for all.
            </p>
            <Link to="/events/durgapuja" className="mt-4 inline-block text-warm-red font-semibold hover:underline">Register Now →</Link>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-india-green">
            <h2 className="text-2xl font-bold mb-4 text-india-green">Support Us</h2>
            <p className="text-gray-700">
              Your support helps us organize events successfully. Donations are tax-deductible.
            </p>
            <Link to="/donation" className="mt-4 inline-block text-india-green font-semibold hover:underline">Donate →</Link>
          </div>
        </div>
      </div>
    </div>
  );
};
