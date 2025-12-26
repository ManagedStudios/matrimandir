import React, { useState } from 'react';
import { Sun, Award } from 'lucide-react';

export const SuryaNamaskar = () => {
  const [dailyCount, setDailyCount] = useState<number>(0);
  const [totalCount, setTotalCount] = useState<number>(4520); // Simulated total

  const handleAddRounds = () => {
    if (dailyCount > 0) {
      setTotalCount(prev => prev + dailyCount);
      setDailyCount(0);
      alert(`Added ${dailyCount} rounds! Great job!`);
    }
  };

  const progressPercentage = Math.min((totalCount / 10000) * 100, 100);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Sun className="w-16 h-16 text-warm-orange mx-auto mb-4" />
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-warm-orange">Surya Namaskar Marathon</h1>
          <p className="text-xl text-gray-700">Goal: 10,000 Rounds Collectively</p>
        </div>

        {/* Progress Section */}
        <div className="bg-white p-8 rounded-lg shadow-lg mb-12">
          <div className="flex justify-between items-end mb-2">
            <span className="text-2xl font-bold text-gray-800">{totalCount.toLocaleString()}</span>
            <span className="text-gray-500">of 10,000 rounds</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-6 mb-8 overflow-hidden">
            <div
              className="bg-gradient-to-r from-yellow-400 to-orange-500 h-6 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4">Log Your Rounds for Today</h3>
            <div className="flex justify-center items-center gap-4">
              <input
                type="number"
                min="1"
                placeholder="Rounds"
                className="border border-gray-300 rounded px-4 py-2 w-32 text-center text-lg"
                value={dailyCount || ''}
                onChange={(e) => setDailyCount(parseInt(e.target.value))}
              />
              <button
                onClick={handleAddRounds}
                className="bg-warm-orange text-white font-bold py-2 px-6 rounded hover:bg-orange-600 transition-colors"
              >
                Add Rounds
              </button>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Rules & Guidelines</h2>
            <p className="mb-4">
              "Please do Surya Namaskar rounds according to your own pace, time, convenience... Best is if you contribute rounds every day starting from 21st September till 2nd Oct."
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
              <Award className="w-6 h-6 text-deep-saffron mr-2" />
              Participation Levels
            </h2>
            <ul className="space-y-3">
              <li className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-green-500 mr-3"></span>
                <span><strong>Beginner:</strong> 3-5 Rounds per day</span>
              </li>
              <li className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-yellow-500 mr-3"></span>
                <span><strong>Intermediate:</strong> 5-10 Rounds per day</span>
              </li>
              <li className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-red-500 mr-3"></span>
                <span><strong>Advanced:</strong> 10-25 Rounds per day</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
