import React from "react";
import { useAuth } from "../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();

  const adminStats = [
    { label: "Total Students", value: "250", color: "blue" },
    { label: "Active Drives", value: "8", color: "green" },
    { label: "Placements", value: "45", color: "purple" },
    { label: "Pending Approvals", value: "12", color: "orange" },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-blue-100">Manage company drives, student data, and placement activities</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {adminStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6">
            <div className="text-2xl font-bold text-gray-800 mb-1">{stat.value}</div>
            <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full bg-green-500 hover:bg-green-600 text-white p-3 rounded-lg font-semibold transition-colors text-left">
              🏢 Post New Company Drive
            </button>
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg font-semibold transition-colors text-left">
              📚 Upload Study Material
            </button>
            <button className="w-full bg-purple-500 hover:bg-purple-600 text-white p-3 rounded-lg font-semibold transition-colors text-left">
              👥 Manage Students
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="p-3 border rounded-lg">
              <div className="font-medium">New drive posted: Google</div>
              <div className="text-sm text-gray-600">Software Engineer • 30 LPA</div>
            </div>
            <div className="p-3 border rounded-lg">
              <div className="font-medium">Material uploaded: DSA Guide</div>
              <div className="text-sm text-gray-600">Coding • 45 students accessed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;