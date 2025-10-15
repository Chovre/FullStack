import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { MOCK_COMPANIES } from "../data/mockData";

function DrivesPage() {
  const { user } = useAuth();
  const [drives, setDrives] = useState(MOCK_COMPANIES);
  const [searchQuery, setSearchQuery] = useState('');

  const eligibleDrives = drives.filter(d => 
    user?.role === "Admin" || (
      d.minCGPA <= (user?.cgpa || 0) && 
      d.backlogsAllowed >= (user?.backlogs || 0) && 
      d.eligibleBranches.includes(user?.branch || 'CSE')
    )
  );

  const filteredDrives = eligibleDrives.filter(drive =>
    drive.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    drive.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Admin Drive Management Component (moved here to avoid import issues)
  const DriveManager = () => {
    const [showForm, setShowForm] = useState(false);

    const deleteDrive = (id) => {
      setDrives(drives.filter(drive => drive.id !== id));
    };

    const DriveForm = ({ onClose }) => {
      const [newDrive, setNewDrive] = useState({
        name: '', 
        date: '', 
        minCGPA: 6.0, 
        backlogsAllowed: 0, 
        eligibleBranches: [], 
        ctc: '', 
        position: '',
        description: '',
        category: 'IT Services'
      });

      const handleAddDrive = (e) => {
        e.preventDefault();
        const id = drives.length + 1;
        setDrives([...drives, {
          ...newDrive, 
          id, 
          logo: "🏢"
        }]);
        setNewDrive({
          name: '', 
          date: '', 
          minCGPA: 6.0, 
          backlogsAllowed: 0, 
          eligibleBranches: [], 
          ctc: '', 
          position: '',
          description: '',
          category: 'IT Services'
        });
        onClose();
      };

      const branches = ["CSE", "ECE", "IT", "EEE", "Mechanical", "Civil", "Chemical"];

      return (
        <div className="bg-white rounded-xl p-6 max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Post New Company Drive</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-xl">
              ✕
            </button>
          </div>
          
          <form onSubmit={handleAddDrive} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input
                  placeholder="e.g., Google, Microsoft"
                  value={newDrive.name}
                  onChange={e => setNewDrive({...newDrive, name: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Drive Date</label>
                <input
                  type="date"
                  value={newDrive.date}
                  onChange={e => setNewDrive({...newDrive, date: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
              <input
                placeholder="e.g., Software Engineer, Data Analyst"
                value={newDrive.position}
                onChange={e => setNewDrive({...newDrive, position: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                placeholder="Brief description about the company and role..."
                value={newDrive.description}
                onChange={e => setNewDrive({...newDrive, description: e.target.value})}
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CTC Package</label>
                <input
                  placeholder="e.g., 12 LPA, 30 LPA"
                  value={newDrive.ctc}
                  onChange={e => setNewDrive({...newDrive, ctc: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Minimum CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={newDrive.minCGPA}
                  onChange={e => setNewDrive({...newDrive, minCGPA: parseFloat(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Backlogs Allowed</label>
                <input
                  type="number"
                  min="0"
                  value={newDrive.backlogsAllowed}
                  onChange={e => setNewDrive({...newDrive, backlogsAllowed: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={newDrive.category}
                  onChange={e => setNewDrive({...newDrive, category: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="IT Services">IT Services</option>
                  <option value="Product">Product</option>
                  <option value="Startup">Startup</option>
                  <option value="Finance">Finance</option>
                  <option value="Consulting">Consulting</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Eligible Branches</label>
              <div className="grid grid-cols-4 gap-2">
                {branches.map(branch => (
                  <label key={branch} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={newDrive.eligibleBranches.includes(branch)}
                      onChange={(e) => {
                        const updatedBranches = e.target.checked
                          ? [...newDrive.eligibleBranches, branch]
                          : newDrive.eligibleBranches.filter(b => b !== branch);
                        setNewDrive({...newDrive, eligibleBranches: updatedBranches});
                      }}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm">{branch}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Post Drive
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      );
    };

    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">Manage Company Drives</h3>
          <button 
            onClick={() => setShowForm(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold"
          >
            + Add New Drive
          </button>
        </div>

        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="max-w-2xl w-full">
              <DriveForm onClose={() => setShowForm(false)} />
            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Company</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Position</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">CTC</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Min CGPA</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {drives.map((drive) => (
                  <tr key={drive.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="text-2xl">{drive.logo}</div>
                        <div>
                          <div className="font-medium text-gray-800">{drive.name}</div>
                          <div className="text-sm text-gray-500">{drive.category}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-medium text-gray-700">{drive.position}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-sm font-medium">
                        {drive.ctc}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-700 font-medium">{drive.minCGPA}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-gray-600">{drive.date}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteDrive(drive.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {drives.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <div className="text-4xl mb-4">🏢</div>
                <p>No company drives posted yet.</p>
                <p className="text-sm">Add your first drive to get started!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Company Drives</h1>
        <p className="text-blue-100">
          {user?.role === "Student" 
            ? "Explore eligible company drives and opportunities" 
            : "Manage all company drives and eligibility criteria"
          }
        </p>
      </div>

      {user?.role === "Admin" ? (
        <DriveManager />
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <input
                  placeholder="Search companies or positions..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <span className="absolute left-3 top-3 text-gray-400">🔍</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredDrives.map(drive => (
              <div key={drive.id} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-all hover:shadow-md">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{drive.logo}</div>
                    <div>
                      <h3 className="font-bold text-gray-800 text-lg">{drive.name}</h3>
                      <p className="text-gray-600">{drive.position}</p>
                      <div className="flex gap-4 mt-2 text-sm text-gray-500">
                        <span>📅 {drive.date}</span>
                        <span>💰 {drive.ctc}</span>
                        <span>🎯 Min CGPA: {drive.minCGPA}</span>
                      </div>
                    </div>
                  </div>
                  
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                    Eligible
                  </span>
                </div>
                
                <div className="mt-4 flex justify-between items-center">
                  <div className="text-sm text-gray-600">
                    Eligible Branches: {Array.isArray(drive.eligibleBranches) ? drive.eligibleBranches.join(', ') : drive.eligibleBranches}
                  </div>
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredDrives.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">🏢</div>
              <p className="text-lg font-medium mb-2">No eligible drives found</p>
              <p>Check back later for new opportunities!</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DrivesPage;