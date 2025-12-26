import React from 'react';
import { CreditCard, Banknote } from 'lucide-react';

export const Donation = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold mb-6 text-deep-saffron border-b pb-4">DONATION & MEMBERSHIP</h1>

        <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-deep-saffron">
          <p className="text-xl font-medium text-gray-800 mb-4">
            "Please donate. Your support will help us in organizing the events most successfully. As Matri Mandir is a non-profit registered organization, you can adjust your donation with tax return."
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Online Payment */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4 text-warm-orange">
              <CreditCard className="w-8 h-8 mr-3" />
              <h2 className="text-xl font-bold">PayPal / Card</h2>
            </div>
            <p className="text-gray-600 mb-6">Support us instantly via secure online payment.</p>
            <button className="w-full bg-warm-orange text-white font-bold py-3 px-4 rounded hover:bg-orange-600 transition-colors">
              Donate via PayPal
            </button>
          </div>

          {/* Bank Transfer */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center mb-4 text-india-green">
              <Banknote className="w-8 h-8 mr-3" />
              <h2 className="text-xl font-bold">Bank Transfer</h2>
            </div>
            <p className="text-gray-600 mb-4">In case you want to transfer directly from your bank, please use the following bank details of Matri Mandir.</p>
            <div className="bg-gray-50 p-4 rounded text-sm text-gray-700 space-y-1">
              <p><span className="font-semibold">Account holder:</span> Matri Mandir Kulturverein e.V.</p>
              <p><span className="font-semibold">Bank:</span> Stadtsparkasse München</p>
              <p><span className="font-semibold">IBAN:</span> DE28 7015 0000 1003 8144 47</p>
              <p><span className="font-semibold">BIC:</span> SSKMDEMMXXX</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
