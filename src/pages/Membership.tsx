import React from 'react';
import { FileText, Download } from 'lucide-react';

export const Membership = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-6 text-deep-saffron border-b pb-4">MEMBERSHIP / MITGLIEDSCHAFT</h1>

        <div className="space-y-6 text-lg text-gray-700 mb-8">
          <p>
            Become a member and support actively. Matri Mandir is a non-profit registered organization; you can adjust your membership fee with tax return.
          </p>
          <p className="italic text-gray-600">
            Seien Sie ein Mitglied und unterstützen Sie uns aktiv. Matri Mandir Kulturverein e.V. ist ein gemeinnütziger Verein, die Mitgliedsgebühr kann man mit der Steuererklärung abgleichen.
          </p>
        </div>

        <div className="bg-orange-50 p-6 rounded-lg border border-orange-200 flex flex-col items-center text-center">
          <FileText className="w-12 h-12 text-deep-saffron mb-4" />
          <h3 className="text-xl font-bold mb-2">Membership Application Form</h3>
          <p className="text-gray-600 mb-6">Download the official membership form to apply.</p>

          <button className="flex items-center gap-2 bg-deep-saffron text-white font-bold py-3 px-6 rounded-full hover:bg-orange-600 transition-colors">
            <Download size={20} />
            Download Membership Form
          </button>

          <div className="mt-4 text-sm text-gray-500 space-y-1">
            <p>(for english version, please consider only the page 1)</p>
            <p>(für deutsche Version, bitte nur die Seite 2 berücksichtigen)</p>
          </div>
        </div>
      </div>
    </div>
  );
};
