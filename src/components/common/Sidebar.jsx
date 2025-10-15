import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  
  const studentMenu = [
    { path: "/dashboard", icon: "📊", label: "Dashboard" },
    { path: "/profile", icon: "👤", label: "Profile" },
    { path: "/materials", icon: "📚", label: "Study Materials" },
    { path: "/drives", icon: "🏢", label: "Company Drives" },
    { path: "/resume-analyzer", icon: "✨", label: "Resume Analyzer" },
    { path: "/interview-prep", icon: "💼", label: "Interview Prep" },
    { path: "/analytics", icon: "📈", label: "Analytics" },
    { path: "/settings", icon: "⚙️", label: "Settings" },
  ];

  const adminMenu = [
    { path: "/admin-dashboard", icon: "📊", label: "Dashboard" },
    { path: "/students", icon: "👥", label: "Student Management" },
    { path: "/materials", icon: "📚", label: "Manage Materials" },
    { path: "/drives", icon: "🏢", label: "Manage Drives" },
    { path: "/analytics", icon: "📈", label: "Analytics" },
    { path: "/settings", icon: "⚙️", label: "Settings" },
  ];

  const menuItems = user?.role === "Admin" ? adminMenu : studentMenu;

  return (
    <div className="flex gap-6 min-h-screen">
      <aside className="w-64 bg-white rounded-xl shadow-lg p-6 h-fit sticky top-6">
        <h3 className="font-bold text-gray-700 mb-6">Navigation</h3>
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link 
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? "bg-blue-50 text-blue-600 border border-blue-200"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        
        {/* Quick Stats for Students */}
        {user?.role === "Student" && (
          <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
            <h4 className="font-semibold text-gray-700 mb-2">Quick Stats</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Resume Score</span>
                <span className="font-semibold text-green-600">78%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Eligible Drives</span>
                <span className="font-semibold text-blue-600">12</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Preparation</span>
                <span className="font-semibold text-orange-600">65%</span>
              </div>
            </div>
          </div>
        )}
      </aside>
      
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}

export default Sidebar;