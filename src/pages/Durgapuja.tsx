import React, { useState } from 'react';
import { MapPin, Calendar, Users } from 'lucide-react';

export const Durgapuja = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    slot: '',
    guests: 1
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Registration simulated! In a real app, this would save to Supabase.');
    // Here you would call Supabase to insert into 'registrations' table
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-bengal-red">DURGAPUJA 2025</h1>
        <p className="text-xl text-gray-700 mb-8 italic">বোধন থেকে বিসর্জন, রইল সবার শারদীয় নিমন্ত্রণ।</p>

        <div className="bg-orange-50 border-l-4 border-deep-saffron p-6 mb-8 rounded-r-lg">
          <p className="text-lg text-gray-800">
            "Durgapuja at Matri Mandir Munich is open for all with no entry fee – for the sake of a secure and congenial Durgapuja celebration as well as to avoid long queue please register yourself."
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Event Details</h2>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-deep-saffron mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Venue</h3>
                  <p className="text-gray-600">
                    Eisernes Haus, Schloss Nymphenburg, Munich
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Calendar className="w-6 h-6 text-deep-saffron mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Schedule</h3>
                  <ul className="text-gray-600 list-disc ml-5 mt-2">
                    <li>28 Sep: Panchami</li>
                    <li>29 Sep: Sashthi</li>
                    <li>30 Sep: Saptami</li>
                    <li>01 Oct: Ashtami & Sandhi Puja</li>
                    <li>02 Oct: Navami & Dashami</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mt-8">
                <h3 className="font-bold text-lg mb-2">Acknowledgements</h3>
                <p className="text-gray-700 italic">
                  "We remain incessantly grateful to the honorable mayor of Munich, Mr. Dieter Reiter, for his beautiful Durgapuja greetings."
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg h-fit">
            <div className="flex items-center mb-6 text-bengal-red">
              <Users className="w-6 h-6 mr-3" />
              <h2 className="text-xl font-bold">Registration</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bengal-red"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bengal-red"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Date/Slot</label>
                <select
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bengal-red"
                  value={formData.slot}
                  onChange={(e) => setFormData({...formData, slot: e.target.value})}
                  required
                >
                  <option value="">Select a date</option>
                  <option value="sep28">28 Sep - Panchami</option>
                  <option value="sep29">29 Sep - Sashthi</option>
                  <option value="sep30">30 Sep - Saptami</option>
                  <option value="oct01">01 Oct - Ashtami</option>
                  <option value="oct02">02 Oct - Dashami</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Number of Guests</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-bengal-red"
                  value={formData.guests}
                  onChange={(e) => setFormData({...formData, guests: parseInt(e.target.value)})}
                />
              </div>
              <button type="submit" className="w-full bg-bengal-red text-white font-bold py-3 px-4 rounded hover:bg-red-700 transition-colors shadow-md">
                Register Free
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
