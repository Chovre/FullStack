import React, { useState } from "react";

function ProgressTracker() {
  const [progress, setProgress] = useState({
    Aptitude: 30, 
    Coding: 45, 
    HR: 10, 
    Resume: 20
  });

  function update(topic, delta) { 
    setProgress(prev => ({
      ...prev, 
      [topic]: Math.min(100, Math.max(0, prev[topic] + delta))
    })); 
  }

  return (
    <div className="space-y-4">
      {Object.entries(progress).map(([topic, value]) => (
        <div key={topic} className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-medium text-gray-700">{topic}</span>
            <span className="text-sm font-semibold text-gray-600">{value}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div 
              style={{ width: `${value}%` }}
              className="h-3 bg-blue-500 rounded-full transition-all duration-500"
            ></div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => update(topic, 10)}
              className="flex-1 bg-green-50 text-green-600 hover:bg-green-100 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              +10%
            </button>
            <button 
              onClick={() => update(topic, -10)}
              className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              -10%
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProgressTracker;