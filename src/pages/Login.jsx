import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState("Student");
  const [form, setForm] = useState({
    name: '', 
    email: '', 
    cgpa: 8.0, 
    branch: 'CSE', 
    backlogs: 0
  });

  function handleSubmit(e) {
    e.preventDefault();
    login(role, form);
    if (role === "Student") {
      navigate('/dashboard');
    } else {
      navigate('/admin-dashboard');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#D3DAD9] via-white to-[#F0F4F8] py-8 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg border border-[#D3DAD9] p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-[#715A5A] to-[#44444E] rounded-xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-lg font-bold">P</span>
            </div>
            <h2 className="text-2xl font-bold text-[#37353E] mb-2">Welcome to Placify</h2>
            <p className="text-[#715A5A] text-sm">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-[#D3DAD9]/20 rounded-lg p-3">
              <label className="block text-sm font-medium text-[#37353E] mb-2">Login As</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("Student")}
                  className={`p-3 rounded-lg border transition-all duration-200 text-sm font-medium ${
                    role === "Student" 
                      ? "border-[#715A5A] bg-[#715A5A] text-white" 
                      : "border-[#D3DAD9] text-[#44444E] hover:border-[#715A5A]"
                  }`}
                >
                  👨‍🎓 Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole("Admin")}
                  className={`p-3 rounded-lg border transition-all duration-200 text-sm font-medium ${
                    role === "Admin" 
                      ? "border-[#44444E] bg-[#44444E] text-white" 
                      : "border-[#D3DAD9] text-[#44444E] hover:border-[#44444E]"
                  }`}
                >
                  👨‍🏫 Admin
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <input
                  placeholder="Full Name"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-3 py-2.5 text-sm border border-[#D3DAD9] rounded-lg focus:ring-1 focus:ring-[#715A5A] focus:border-[#715A5A] transition-all duration-200"
                  required
                />
              </div>

              <div>
                <input
                  placeholder="Email Address"
                  value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full px-3 py-2.5 text-sm border border-[#D3DAD9] rounded-lg focus:ring-1 focus:ring-[#715A5A] focus:border-[#715A5A] transition-all duration-200"
                  type="email"
                  required
                />
              </div>

              {role === 'Student' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number"
                      placeholder="CGPA"
                      value={form.cgpa}
                      onChange={e => setForm({...form, cgpa: parseFloat(e.target.value)})}
                      className="w-full px-3 py-2.5 text-sm border border-[#D3DAD9] rounded-lg focus:ring-1 focus:ring-[#715A5A] focus:border-[#715A5A] transition-all duration-200"
                    />
                    <select
                      value={form.branch}
                      onChange={e => setForm({...form, branch: e.target.value})}
                      className="w-full px-3 py-2.5 text-sm border border-[#D3DAD9] rounded-lg focus:ring-1 focus:ring-[#715A5A] focus:border-[#715A5A] transition-all duration-200"
                    >
                      <option value="CSE">CSE</option>
                      <option value="ECE">ECE</option>
                      <option value="IT">IT</option>
                    </select>
                  </div>

                  <div>
                    <input
                      type="number"
                      placeholder="Backlogs"
                      value={form.backlogs}
                      onChange={e => setForm({...form, backlogs: parseInt(e.target.value)})}
                      className="w-full px-3 py-2.5 text-sm border border-[#D3DAD9] rounded-lg focus:ring-1 focus:ring-[#715A5A] focus:border-[#715A5A] transition-all duration-200"
                    />
                  </div>
                </>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#715A5A] to-[#44444E] text-white py-2.5 rounded-lg font-medium text-sm transition-all duration-200 hover:shadow-md"
            >
              Continue as {role}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
  
export default Login;