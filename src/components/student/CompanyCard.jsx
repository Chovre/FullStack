import React from "react";
import { Link } from "react-router-dom";

function CompanyCard({ company }) {
  const getEligibilityColor = (minCGPA, userCGPA) => {
    if (userCGPA >= minCGPA + 1) return "bg-green-100 text-green-600";
    if (userCGPA >= minCGPA) return "bg-blue-100 text-blue-600";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="border border-gray-200 rounded-xl p-4 hover:border-blue-300 transition-all bg-white hover:shadow-md">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{company.logo}</div>
          <div>
            <h4 className="font-semibold text-gray-800">{company.name}</h4>
            <p className="text-sm text-gray-600">{company.position}</p>
          </div>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium ${getEligibilityColor(company.minCGPA, 8.5)}`}>
          {8.5 >= company.minCGPA ? "Eligible" : "Review"}
        </span>
      </div>
      
      <div className="space-y-2 mb-3">
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">💰 Package</span>
          <span className="font-medium">{company.ctc}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">🎯 Min CGPA</span>
          <span className="font-medium">{company.minCGPA}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-500">📅 Drive Date</span>
          <span className="font-medium">{company.date}</span>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">
          Branches: {company.eligibleBranches.join(', ')}
        </span>
        <Link 
          to="/drives" 
          className="bg-blue-50 text-blue-600 hover:bg-blue-100 px-3 py-1 rounded-lg text-sm font-medium transition-colors"
        >
          Apply
        </Link>
      </div>
    </div>
  );
}

export default CompanyCard;