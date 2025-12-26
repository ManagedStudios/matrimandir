import React, { useState } from 'react';

// Mock Data
const images = [
  { id: 1, year: 2024, event: 'Durgapuja', url: 'https://images.unsplash.com/photo-1567591414240-e13630607629?auto=format&fit=crop&q=80&w=800' },
  { id: 2, year: 2024, event: 'Durgapuja', url: 'https://images.unsplash.com/photo-1596700812239-44755106606a?auto=format&fit=crop&q=80&w=800' },
  { id: 3, year: 2023, event: 'Cultural Event', url: 'https://images.unsplash.com/photo-1623945532296-189f417852c0?auto=format&fit=crop&q=80&w=800' },
  { id: 4, year: 2023, event: 'Durgapuja', url: 'https://images.unsplash.com/photo-1541535650810-10d26f5c2ab3?auto=format&fit=crop&q=80&w=800' },
  { id: 5, year: 2022, event: 'Picnic', url: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800' },
  { id: 6, year: 2022, event: 'Durgapuja', url: 'https://images.unsplash.com/photo-1605218427368-35b0e00a35e8?auto=format&fit=crop&q=80&w=800' },
];

export const Gallery = () => {
  const [selectedYear, setSelectedYear] = useState<string>('All');

  const years = ['All', ...Array.from(new Set(images.map(img => img.year.toString()))).sort().reverse()];

  const filteredImages = selectedYear === 'All'
    ? images
    : images.filter(img => img.year.toString() === selectedYear);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-deep-saffron border-b pb-4">GALLERY</h1>

      {/* Filter */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {years.map(year => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={`px-4 py-2 rounded-full font-semibold transition-colors whitespace-nowrap ${
              selectedYear === year
                ? 'bg-deep-saffron text-white'
                : 'bg-white text-gray-600 hover:bg-orange-100'
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.map(img => (
          <div key={img.id} className="bg-white rounded-lg shadow-md overflow-hidden group">
            <div className="relative aspect-video overflow-hidden">
              <img
                src={img.url}
                alt={`${img.event} ${img.year}`}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                <p className="text-white font-bold">{img.event}</p>
                <p className="text-white/80 text-sm">{img.year}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
