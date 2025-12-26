import React from 'react';
import { Mail, MapPin, Clock } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-deep-saffron border-b pb-4">CONTACT</h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md h-full">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Get in Touch</h2>
            <p className="text-lg text-gray-700 mb-8">
              "Wir sind jederzeit verfügbar. Please let us know your query."
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-deep-saffron mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Address</h3>
                  <p className="text-gray-600">
                    Matri Mandir Kulturverein e.V.<br />
                    (Bei Fam. Saha)<br />
                    Gertrud-Grunow-Str. 50<br />
                    80807 München
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="w-6 h-6 text-deep-saffron mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Opening Hours / Appointments</h3>
                  <p className="text-gray-600">
                    For visit, please make an appointment per email.<br />
                    <span className="italic text-sm">Für Besichtigung oder Treffen bitte per Email einen Termin vereinbaren.</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-deep-saffron mr-4 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                  <a href="mailto:info@matrimandir.de" className="text-blue-600 hover:underline">info@matrimandir.de</a>
                </div>
              </div>
            </div>
          </div>

          {/* Simple Contact Form Placeholder */}
          <div className="bg-white p-8 rounded-lg shadow-md h-full">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Send us a message</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-deep-saffron" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-deep-saffron" placeholder="your.email@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input type="text" className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-deep-saffron" placeholder="Subject" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-deep-saffron h-32" placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full bg-deep-saffron text-white font-bold py-3 px-4 rounded hover:bg-orange-600 transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
