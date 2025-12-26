import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-orange-100 border-t border-orange-200 mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-gray-700">
          {/* Organization Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-deep-saffron">Matri Mandir Kulturverein e.V.</h3>
            <p>Gertrud-Grunow-Str. 50</p>
            <p>80807 München</p>
            <p>(bei Fam. Saha)</p>
            <p className="mt-2">
              Email: <a href="mailto:info@matrimandir.de" className="text-blue-600 hover:underline">info@matrimandir.de</a>
            </p>
            <p>Web: <a href="https://www.matrimandir.de" className="text-blue-600 hover:underline">www.matrimandir.de</a></p>
          </div>

          {/* Board Members */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-deep-saffron">Board Members (Vorstand)</h3>
            <ul className="space-y-1">
              <li>Shiva Shankar Paul</li>
              <li>Dilip Dey</li>
              <li>Monoj Saha</li>
              <li>Dr. Prodyut Talukder</li>
              <li>Aditi Gupta</li>
            </ul>
          </div>

          {/* Bank Details */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-deep-saffron">Bank Details</h3>
            <p>Bank: Stadtsparkasse München</p>
            <p>IBAN: DE28 7015 0000 1003 8144 47</p>
            <p>BIC: SSKMDEMMXXX</p>
          </div>
        </div>

        <div className="border-t border-orange-200 mt-8 pt-4 text-center text-xs text-gray-500">
          <p>© 2025 matrimandir. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
