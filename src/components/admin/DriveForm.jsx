import React, { useState } from "react";

function DriveForm({ drives, setDrives, onClose }) {
  const [newDrive, setNewDrive] = useState({
    name: '', 
    date: '', 
    minCGPA: 6.0, 
    backlogsAllowed: 0, 
    eligibleBranches: '', 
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
      eligibleBranches: newDrive.eligibleBranches.split(',').map(s => s.trim()),
      logo: "🏢"
    }]);
    setNewDrive({
      name: '', 
      date: '', 
      minCGPA: 6.0, 
      backlogsAllowed: 0, 
      eligibleBranches: '', 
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
                    const branches = newDrive.eligibleBranches.split(',').filter(b => b.trim());
                    if (e.target.checked) {
                      branches.push(branch);
                    } else {
                      const index = branches.indexOf(branch);
                      if (index > -1) branches.splice(index, 1);
                    }
                    setNewDrive({...newDrive, eligibleBranches: branches.join(', ')});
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
}

export default DriveForm;