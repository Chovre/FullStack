import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

function StudentManagement() {
  const { user } = useAuth();
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Aarav Sharma",
      email: "aarav.sharma@example.com",
      branch: "CSE",
      cgpa: 9.2,
      backlogs: 0,
      resumeScore: 85,
      appliedDrives: 5,
      status: "Active",
      placementStatus: "Not Placed"
    },
    {
      id: 2,
      name: "Priya Patel",
      email: "priya.patel@example.com",
      branch: "IT",
      cgpa: 8.7,
      backlogs: 1,
      resumeScore: 78,
      appliedDrives: 3,
      status: "Active",
      placementStatus: "Not Placed"
    },
    {
      id: 3,
      name: "Rohan Kumar",
      email: "rohan.kumar@example.com",
      branch: "ECE",
      cgpa: 7.8,
      backlogs: 2,
      resumeScore: 65,
      appliedDrives: 2,
      status: "Active",
      placementStatus: "Not Placed"
    },
    {
      id: 4,
      name: "Neha Gupta",
      email: "neha.gupta@example.com",
      branch: "CSE",
      cgpa: 9.5,
      backlogs: 0,
      resumeScore: 92,
      appliedDrives: 8,
      status: "Placed",
      placementStatus: "Google - 30 LPA"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterBranch, setFilterBranch] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterBranch === "All" || student.branch === filterBranch) &&
    (filterStatus === "All" || student.placementStatus.includes(filterStatus))
  );

  const branches = ["All", "CSE", "IT", "ECE", "EEE"];
  const statuses = ["All", "Placed", "Not Placed"];

  const updateStudentStatus = (studentId, newStatus) => {
    setStudents(students.map(student =>
      student.id === studentId 
        ? { ...student, placementStatus: newStatus }
        : student
    ));
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Student Management</h1>
        <p className="text-blue-100">Manage student profiles, track placements, and monitor progress</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-blue-600 mb-1">{students.length}</div>
          <div className="text-gray-600 text-sm font-medium">Total Students</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-green-600 mb-1">
            {students.filter(s => s.placementStatus !== "Not Placed").length}
          </div>
          <div className="text-gray-600 text-sm font-medium">Placed Students</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-1">
            {students.reduce((acc, student) => acc + student.appliedDrives, 0)}
          </div>
          <div className="text-gray-600 text-sm font-medium">Total Applications</div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 text-center">
          <div className="text-2xl font-bold text-orange-600 mb-1">
            {(students.reduce((acc, student) => acc + student.resumeScore, 0) / students.length).toFixed(1)}%
          </div>
          <div className="text-gray-600 text-sm font-medium">Avg Resume Score</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search students by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute left-3 top-3 text-gray-400">🔍</span>
            </div>
          </div>
          <select
            value={filterBranch}
            onChange={(e) => setFilterBranch(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {branches.map(branch => (
              <option key={branch} value={branch}>{branch}</option>
            ))}
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {statuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        {/* Students Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Student</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Branch</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">CGPA</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Resume Score</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Applications</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium text-gray-800">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.email}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded text-xs font-medium">
                      {student.branch}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-800">{student.cgpa}</span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-green-500"
                          style={{ width: `${student.cgpa * 10}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-gray-800">{student.resumeScore}%</span>
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-purple-500"
                          style={{ width: `${student.resumeScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                      {student.appliedDrives} applied
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      student.placementStatus === "Not Placed" 
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}>
                      {student.placementStatus}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        View Profile
                      </button>
                      <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                        Contact
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredStudents.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">👥</div>
              <p>No students found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Placement Statistics */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Placement Statistics</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Placement by Branch</h4>
            <div className="space-y-3">
              {["CSE", "IT", "ECE", "EEE"].map(branch => {
                const branchStudents = students.filter(s => s.branch === branch);
                const placedCount = branchStudents.filter(s => s.placementStatus !== "Not Placed").length;
                const totalCount = branchStudents.length;
                const percentage = totalCount > 0 ? (placedCount / totalCount) * 100 : 0;
                
                return (
                  <div key={branch} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">{branch}</span>
                      <span className="font-medium text-gray-800">{placedCount}/{totalCount} ({percentage.toFixed(0)}%)</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 rounded-full bg-green-500 transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-700 mb-3">Top Performers</h4>
            <div className="space-y-3">
              {students
                .sort((a, b) => b.cgpa - a.cgpa)
                .slice(0, 5)
                .map((student, index) => (
                  <div key={student.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium text-gray-800">{student.name}</div>
                      <div className="text-sm text-gray-500">{student.branch}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-green-600">{student.cgpa} CGPA</div>
                      <div className="text-sm text-gray-500">{student.resumeScore}% Resume</div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentManagement;