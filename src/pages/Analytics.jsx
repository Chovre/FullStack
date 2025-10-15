import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Analytics() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState("30d");

  const progressData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    aptitude: [20, 35, 50, 65],
    coding: [15, 30, 45, 70],
    hr: [10, 25, 35, 50],
    resume: [30, 45, 60, 80]
  };

  const companyStats = [
    { name: "Applied", value: 8, color: "bg-blue-500" },
    { name: "Shortlisted", value: 3, color: "bg-green-500" },
    { name: "Rejected", value: 2, color: "bg-red-500" },
    { name: "Pending", value: 3, color: "bg-yellow-500" }
  ];

  const skillDistribution = [
    { skill: "JavaScript", level: 85 },
    { skill: "React", level: 78 },
    { skill: "Node.js", level: 70 },
    { skill: "Python", level: 65 },
    { skill: "SQL", level: 80 }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Performance Analytics</h1>
            <p className="text-blue-100">Track your progress and identify areas for improvement</p>
          </div>
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-white/20 border border-white/30 text-white rounded-lg px-4 py-2"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-1">78%</div>
          <div className="text-gray-600 text-sm font-medium">Overall Score</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-1">45h</div>
          <div className="text-gray-600 text-sm font-medium">Study Time</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-1">24</div>
          <div className="text-gray-600 text-sm font-medium">Tests Taken</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-orange-600 mb-1">8</div>
          <div className="text-gray-600 text-sm font-medium">Companies Applied</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Progress Chart */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Progress Over Time</h3>
          <div className="space-y-4">
            {Object.entries(progressData).filter(([key]) => key !== 'labels').map(([category, data]) => (
              <div key={category} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700 capitalize">{category}</span>
                  <span className="text-sm font-semibold text-gray-600">{data[data.length - 1]}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="h-3 rounded-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${data[data.length - 1]}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Statistics */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Application Status</h3>
          <div className="space-y-4">
            {companyStats.map((stat, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${stat.color}`}></div>
                  <span className="font-medium text-gray-700">{stat.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-800">{stat.value}</span>
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${stat.color}`}
                      style={{ width: `${(stat.value / 8) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Skill Distribution */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Skill Proficiency</h3>
          <div className="space-y-4">
            {skillDistribution.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">{skill.skill}</span>
                  <span className="text-sm font-semibold text-gray-600">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="h-3 rounded-full bg-green-500 transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Personalized Recommendations</h3>
          <div className="space-y-3">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-1">Improve HR Preparation</h4>
              <p className="text-blue-700 text-sm">Your HR interview scores are 20% below average. Practice common HR questions.</p>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-1">Focus on System Design</h4>
              <p className="text-green-700 text-sm">Based on your target companies, system design knowledge is crucial.</p>
            </div>
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-1">Update Resume Projects</h4>
              <p className="text-purple-700 text-sm">Add 2-3 more projects to strengthen your resume.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Study Time Distribution */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Study Time Distribution</h3>
        <div className="grid grid-cols-5 gap-4">
          {[
            { subject: "Aptitude", hours: 15, color: "bg-blue-500" },
            { subject: "Coding", hours: 20, color: "bg-green-500" },
            { subject: "HR Prep", hours: 5, color: "bg-yellow-500" },
            { subject: "Projects", hours: 12, color: "bg-purple-500" },
            { subject: "Resume", hours: 8, color: "bg-orange-500" }
          ].map((item, index) => (
            <div key={index} className="text-center">
              <div className={`h-2 rounded-full ${item.color} mb-2`}></div>
              <div className="font-semibold text-gray-800">{item.hours}h</div>
              <div className="text-gray-600 text-sm">{item.subject}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Analytics;