import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { MOCK_COMPANIES } from "../data/mockData";

function StudentDashboard() {
  const { user } = useAuth();
  const [eligibleCompanies, setEligibleCompanies] = useState([]);
  const [recentActivities, setRecentActivities] = useState([]);

  useEffect(() => {
    // Calculate eligible companies based on user profile
    if (user) {
      const eligible = MOCK_COMPANIES.filter(company => 
        company.minCGPA <= user.cgpa && 
        company.backlogsAllowed >= user.backlogs &&
        company.eligibleBranches.includes(user.branch)
      );
      setEligibleCompanies(eligible);

      // Mock recent activities
      setRecentActivities([
        { type: "resume", action: "Resume analyzed", score: 78, time: "2 hours ago" },
        { type: "material", action: "Completed Aptitude Guide", progress: "+15%", time: "1 day ago" },
        { type: "application", action: "Applied to TCS", status: "Pending", time: "2 days ago" }
      ]);
    }
  }, [user]);

  const stats = [
    { label: "Resume Score", value: "78%", color: "text-green-600", bg: "bg-green-50", icon: "📄" },
    { label: "Eligible Companies", value: eligibleCompanies.length.toString(), color: "text-blue-600", bg: "bg-blue-50", icon: "🏢" },
    { label: "Applied Drives", value: "3", color: "text-purple-600", bg: "bg-purple-50", icon: "📝" },
    { label: "Preparation", value: "65%", color: "text-orange-600", bg: "bg-orange-50", icon: "📊" },
  ];

  // Progress Tracker Component
  const ProgressTracker = () => {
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
  };

  // Company Card Component
  const CompanyCard = ({ company }) => {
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
          <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-xs font-medium">
            Eligible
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
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner - Fixed to match the image */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold mb-2">Hello, {user?.name || "Student"}! 👋</h1>
            <p className="text-blue-100 text-lg">
              Branch: {user?.branch || "CSE"} • CGPA: {user?.cgpa || "0"} • Backlogs: {user?.backlogs || "0"}
            </p>
            <div className="mt-4 flex gap-2">
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                🎯 {eligibleCompanies.length} Opportunities
              </span>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">
                📈 Ready for placement
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">65%</div>
            <div className="text-blue-100">Overall Preparedness</div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className={`${stat.bg} rounded-xl p-6 transition-transform hover:scale-105`}>
            <div className="flex items-center justify-between">
              <div>
                <div className={`text-2xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
                <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
              </div>
              <div className="text-2xl">{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link 
              to="/resume-analyzer"
              className="flex items-center space-x-3 bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              <span className="text-xl">📄</span>
              <span>Analyze Resume</span>
            </Link>
            <Link 
              to="/materials"
              className="flex items-center space-x-3 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              <span className="text-xl">📚</span>
              <span>Study Materials</span>
            </Link>
            <Link 
              to="/drives"
              className="flex items-center space-x-3 bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg font-semibold transition-all transform hover:scale-105"
            >
              <span className="text-xl">🏢</span>
              <span>View Drives</span>
            </Link>
          </div>
        </div>

        {/* Progress Tracker */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Preparation Progress</h3>
          <ProgressTracker />
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'resume' ? 'bg-green-100 text-green-600' :
                  activity.type === 'material' ? 'bg-blue-100 text-blue-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {activity.type === 'resume' ? '📄' : activity.type === 'material' ? '📚' : '📝'}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{activity.action}</div>
                  <div className="text-xs text-gray-500">{activity.time}</div>
                </div>
                {activity.score && <span className="text-green-600 text-sm font-bold">{activity.score}%</span>}
                {activity.progress && <span className="text-blue-600 text-sm font-bold">{activity.progress}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Eligible Companies */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-800">Top Opportunities for You</h3>
          <Link to="/drives" className="text-blue-600 hover:text-blue-700 font-medium">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {eligibleCompanies.slice(0, 3).map(company => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
        {eligibleCompanies.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <div className="text-4xl mb-4">🎯</div>
            <p className="font-medium">No eligible companies found</p>
            <p className="text-sm">Improve your profile to see more opportunities</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;