import React from 'react';

function MaterialCard({ material }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-200 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
          {material.type}
        </span>
        <span className="text-gray-500 text-sm">📥 {material.downloads}</span>
      </div>
      
      <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">{material.title}</h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{material.description}</p>
      
      <div className="flex justify-between items-center">
        <span className="text-gray-500 text-xs">{material.uploadDate}</span>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors">
          Download
        </button>
      </div>
    </div>
  );
}

export default MaterialCard;