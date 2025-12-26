import React from 'react';

export const About = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-deep-saffron border-b pb-4">ABOUT US</h1>

        <div className="space-y-6 text-lg text-gray-700">
          <p>
            Matri Mandir Kulturverein e.V. is a publicly registered socio-cultural organization in Munich which promotes inherent values, traditions, heritages, cultural activities in Munich, thereby enhancing the friendship, bonding and cultural cooperations among the societies.
          </p>
          <p>
            Matri Mandir Kulturverein e.V. promotes an international attitude towards the tolerance in all areas of culture and the idea of international understanding.
          </p>
        </div>

        <div className="mt-8 pt-6 border-t text-sm text-gray-500">
          <p>Register Nr.: VR 206182 (bei Amtsgericht München)</p>
        </div>
      </div>
    </div>
  );
};
