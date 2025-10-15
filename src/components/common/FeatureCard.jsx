import React from "react";

function FeatureCard({ icon, title, description }) {
  return (
    <div className="text-center p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="font-bold text-gray-800 mb-2 text-lg">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

export default FeatureCard;