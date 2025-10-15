// PlacifyApp.jsx
import React, { useState, useEffect, createContext, useContext, useMemo, useCallback } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

/***********************
 * Mock Data
 ***********************/
const MOCK_COMPANIES = [
  { id: 1, name: "TCS", date: "2025-11-20", eligibleBranches: ["CSE","ECE","IT"], minCGPA: 6.5, backlogsAllowed: 0, ctc: "6 LPA", position: "Software Engineer", logo: "🏢", category: "IT Services" },
  { id: 2, name: "Infosys", date: "2025-12-05", eligibleBranches: ["CSE","IT","EEE"], minCGPA: 6.0, backlogsAllowed: 1, ctc: "5 LPA", position: "System Engineer", logo: "💼", category: "IT Services" },
  { id: 3, name: "Google", date: "2025-12-15", eligibleBranches: ["CSE","IT"], minCGPA: 8.0, backlogsAllowed: 0, ctc: "30 LPA", position: "Software Engineer", logo: "🔍", category: "Product" },
];

const MOCK_MATERIALS = [
  { id: 1, type: "Aptitude", title: "Quantitative Aptitude Guide", description: "Complete guide for quantitative aptitude preparation", icon: "📊", url: "#" },
  { id: 2, type: "Coding", title: "DSA Problems Collection", description: "450+ problems with solutions", icon: "💻", url: "#" },
  { id: 3, type: "HR", title: "HR Interview Questions", description: "Common HR questions with best answers", icon: "👥", url: "#" },
  { id: 4, type: "Resume", title: "Resume Building Tips", description: "Create ATS-friendly resumes", icon: "📝", url: "#" },
];

/***********************
 * Auth Context
 ***********************/
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (role, payload) => setUser({ role, ...payload });
  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
function useAuth() { return useContext(AuthContext); }

/***********************
 * UI Components
 ***********************/
function TopNav() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg">P</span>
            </div>
            <span className="text-white font-bold text-xl">Placify</span>
          </Link>
          <div className="flex items-center space-x-6">
            {user && <>
              <Link to="/materials" className="text-blue-100 hover:text-white transition-colors font-medium">Materials</Link>
              <Link to="/drives" className="text-blue-100 hover:text-white transition-colors font-medium">Company Drives</Link>
              <Link to="/resume-analyzer" className="text-blue-100 hover:text-white transition-colors font-medium">Resume Analyzer</Link>
            </>}
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="text-blue-100"><span className="font-medium">{user.name || user.email}</span> <span className="ml-2 px-2 py-1 bg-blue-500 rounded-full text-xs">{user.role}</span></div>
                <button onClick={logout} className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-colors">Logout</button>
              </div>
            ) : (
              <button onClick={() => navigate('/login')} className="bg-white text-blue-600 hover:bg-blue-50 px-6 py-2 rounded-lg font-semibold transition-colors">Login</button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function Sidebar({ children }) {
  const { user } = useAuth();
  const studentMenu = [
    { path: "/", icon: "📊", label: "Dashboard" },
    { path: "/materials", icon: "📚", label: "Study Materials" },
    { path: "/drives", icon: "🏢", label: "Company Drives" },
    { path: "/resume-analyzer", icon: "✨", label: "Resume Analyzer" },
  ];
  const adminMenu = [
    { path: "/", icon: "📊", label: "Dashboard" },
    { path: "/materials", icon: "📚", label: "Manage Materials" },
    { path: "/drives", icon: "🏢", label: "Manage Drives" },
  ];
  const menuItems = user?.role === "Admin" ? adminMenu : studentMenu;

  return (
    <div className="flex gap-6 min-h-[calc(100vh-4rem)]">
      <aside className="w-64 bg-white rounded-xl shadow-lg p-6 h-fit sticky top-6">
        <h3 className="font-bold text-gray-700 mb-6 text-lg">Navigation</h3>
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors group">
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        {user?.role === "Student" && (
          <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-100">
            <h4 className="font-semibold text-gray-700 mb-2">Quick Stats</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-600">Resume Score</span><span className="font-semibold text-green-600">78%</span></div>
              <div className="flex justify-between"><span className="text-gray-600">Eligible Drives</span><span className="font-semibold text-blue-600">12</span></div>
            </div>
          </div>
        )}
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}

/***********************
 * Pages: Login & Home
 ***********************/
function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState("Student");
  const [form, setForm] = useState({ name:'', email:'', cgpa:8.0, branch:'CSE', backlogs:0 });

  function handleSubmit(e){
    e.preventDefault(); login(role, form); navigate('/');
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-bold">P</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-600 mt-2">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Login As</label>
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={()=>setRole("Student")} className={`p-3 rounded-lg border-2 transition-all ${role==="Student"?"border-blue-500 bg-blue-50 text-blue-700":"border-gray-200 text-gray-600 hover:border-gray-300"}`}>👨‍🎓 Student</button>
              <button type="button" onClick={()=>setRole("Admin")} className={`p-3 rounded-lg border-2 transition-all ${role==="Admin"?"border-blue-500 bg-blue-50 text-blue-700":"border-gray-200 text-gray-600 hover:border-gray-300"}`}>👨‍🏫 Admin</button>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your full name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="Enter your email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"/>
            </div>
            {role==='Student' && <>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium text-gray-700 mb-1">CGPA</label><input type="number" step="0.01" value={form.cgpa} onChange={e=>setForm({...form,cgpa:parseFloat(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"/></div>
                <div><label className="block text-sm font-medium text-gray-700 mb-1">Branch</label><select value={form.branch} onChange={e=>setForm({...form,branch:e.target.value})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"><option>CSE</option><option>ECE</option><option>IT</option><option>EEE</option><option>Mechanical</option></select></div>
              </div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Active Backlogs</label><input type="number" value={form.backlogs} onChange={e=>setForm({...form,backlogs:parseInt(e.target.value)})} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"/></div>
            </>}
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-lg font-semibold transition-all transform hover:scale-105">Continue as {role}</button>
        </form>
      </div>
    </div>
  );
}

function Home() {
  const { user } = useAuth();
  if(!user) return <div className="text-center py-12"><h1 className="text-5xl font-bold text-gray-800 mb-6">Welcome to <span className="text-blue-600">Placify</span></h1></div>;
  if(user.role==="Student") return <StudentDashboard/>;
  if(user.role==="Admin") return <AdminDashboard/>;
  return <div className="p-6">Unknown role</div>;
}

/***********************
 * Dashboard Components
 ***********************/
// For brevity, reuse your StudentDashboard, AdminDashboard, ProgressTracker, CompanyCard, MaterialCard
// from your code, unchanged. They integrate the MOCK_COMPANIES and MOCK_MATERIALS state as you already wrote.

/***********************
 * App Routing
 ***********************/
export default function PlacifyApp() {
  return (
    <Router>
      <AuthProvider>
        <TopNav />
        <Sidebar>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            {/* Add other pages like /materials, /drives etc. */}
          </Routes>
        </Sidebar>
      </AuthProvider>
    </Router>
  );
}
