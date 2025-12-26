import React, { useState } from 'react';

// Mock Data
const posts = [
  {
    id: 1,
    title: 'Upcoming Durgapuja Preparation',
    date: '2025-08-15',
    language: 'English',
    content: 'We are starting our preparations for Durgapuja 2025. Volunteers are welcome to join us this Sunday at the community hall.'
  },
  {
    id: 2,
    title: 'শারদীয় শুভেচ্ছা',
    date: '2024-10-10',
    language: 'Bengali',
    content: 'মাতৃমন্দির সাংস্কৃতিক সংঘের পক্ষ থেকে সকলকে জানাই শারদীয় শুভেচ্ছা। পূজা পরিক্রমা শুরু হবে সকাল ১০টায়।'
  },
  {
    id: 3,
    title: 'Einladung zur Mitgliederversammlung',
    date: '2024-06-20',
    language: 'German',
    content: 'Liebe Mitglieder, wir laden Sie herzlich zu unserer jährlichen Mitgliederversammlung ein.'
  },
];

export const Posts = () => {
  const [selectedLang, setSelectedLang] = useState<string>('All');

  const languages = ['All', 'English', 'Bengali', 'German'];

  const filteredPosts = selectedLang === 'All'
    ? posts
    : posts.filter(post => post.language === selectedLang);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-deep-saffron border-b pb-4">NEWS & POSTS</h1>

      {/* Filter */}
      <div className="flex gap-4 mb-8">
        {languages.map(lang => (
          <button
            key={lang}
            onClick={() => setSelectedLang(lang)}
            className={`px-4 py-2 rounded font-semibold transition-colors ${
              selectedLang === lang
                ? 'bg-deep-saffron text-white'
                : 'bg-white text-gray-600 hover:bg-orange-100'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-6">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-warm-orange">
            <div className="flex justify-between items-start mb-2">
              <h2 className="text-xl font-bold text-gray-800">{post.title}</h2>
              <span className={`text-xs px-2 py-1 rounded ${
                post.language === 'English' ? 'bg-blue-100 text-blue-800' :
                post.language === 'German' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {post.language}
              </span>
            </div>
            <p className="text-gray-500 text-sm mb-4">{post.date}</p>
            <p className="text-gray-700">{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
