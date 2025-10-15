import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function TopNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16 items-center">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <span className="text-white font-bold text-xl">Placify</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            {user && (
              <>
                <Link to="/materials" className="text-blue-100 hover:text-white">
                  Materials
                </Link>
                <Link to="/drives" className="text-blue-100 hover:text-white">
                  Company Drives
                </Link>
                <Link to="/resume-analyzer" className="text-blue-100 hover:text-white">
                  Resume Analyzer
                </Link>
              </>
            )}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="text-blue-100">
                  <span className="font-medium">{user.name}</span>
                  <span className="ml-2 px-2 py-1 bg-blue-500 rounded-full text-xs">
                    {user.role}
                  </span>
                </div>
                <button 
                  onClick={logout}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => navigate('/login')}
                className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg font-semibold"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default TopNav;