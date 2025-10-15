import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import TopNav from './components/common/TopNav';
import Sidebar from './components/common/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StudentProfile from './pages/StudentProfile';
import StudentManagement from './pages/StudentManagement';
import MaterialsPage from './pages/MaterialsPage';
import DrivesPage from './pages/DrivesPage';
import InterviewPrep from './pages/InterviewPrep';
import ResumeAnalyzerPage from './pages/ResumeAnalyzerPage';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <TopNav />
          <div className="max-w-7xl mx-auto px-6 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              
              {/* Student Routes */}
              <Route path="/dashboard" element={
                <PrivateRoute>
                  <Sidebar>
                    <StudentDashboard />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/profile" element={
                <PrivateRoute>
                  <Sidebar>
                    <StudentProfile />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/interview-prep" element={
                <PrivateRoute>
                  <Sidebar>
                    <InterviewPrep />
                  </Sidebar>
                </PrivateRoute>
              } />
              
              {/* Admin Routes */}
              <Route path="/admin-dashboard" element={
                <PrivateRoute>
                  <Sidebar>
                    <AdminDashboard />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/students" element={
                <PrivateRoute>
                  <Sidebar>
                    <StudentManagement />
                  </Sidebar>
                </PrivateRoute>
              } />
              
              {/* Shared Routes */}
              <Route path="/materials" element={
                <PrivateRoute>
                  <Sidebar>
                    <MaterialsPage />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/drives" element={
                <PrivateRoute>
                  <Sidebar>
                    <DrivesPage />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/resume-analyzer" element={
                <PrivateRoute>
                  <Sidebar>
                    <ResumeAnalyzerPage />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/analytics" element={
                <PrivateRoute>
                  <Sidebar>
                    <Analytics />
                  </Sidebar>
                </PrivateRoute>
              } />
              <Route path="/settings" element={
                <PrivateRoute>
                  <Sidebar>
                    <Settings />
                  </Sidebar>
                </PrivateRoute>
              } />
            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;