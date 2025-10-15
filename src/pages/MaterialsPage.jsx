import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { MOCK_MATERIALS } from "../data/mockData";
import MaterialCard from "../components/student/MaterialCard";

function MaterialsPage() {
  const { user } = useAuth();
  const [materials, setMaterials] = useState(MOCK_MATERIALS);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [newMaterial, setNewMaterial] = useState({
    title: '',
    type: 'Coding',
    description: '',
    uploadDate: new Date().toISOString().split('T')[0],
    downloads: 0
  });
  
  const categories = ['All', 'Aptitude', 'Coding', 'HR', 'Resume'];

  const filteredMaterials = materials.filter(m => 
    (filter === 'All' || m.type === filter) &&
    (m.title.toLowerCase().includes(query.toLowerCase()) || 
     m.type.toLowerCase().includes(query.toLowerCase()))
  );

  const handleAddMaterial = (e) => {
    e.preventDefault();
    const id = materials.length + 1;
    setMaterials([...materials, { ...newMaterial, id }]);
    setNewMaterial({
      title: '',
      type: 'Coding',
      description: '',
      uploadDate: new Date().toISOString().split('T')[0],
      downloads: 0
    });
    setShowUploadForm(false);
  };

  const deleteMaterial = (id) => {
    setMaterials(materials.filter(material => material.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Study Materials</h1>
        <p className="text-blue-100">
          {user?.role === "Student" 
            ? "Access curated resources for your placement preparation"
            : "Manage study materials and resources for students"
          }
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex-1">
            <div className="relative">
              <input
                placeholder="Search materials..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg"
              />
              <span className="absolute left-3 top-3 text-gray-400">🔍</span>
            </div>
          </div>
          {user?.role === "Admin" && (
            <button
              onClick={() => setShowUploadForm(true)}
              className="ml-4 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              + Upload Material
            </button>
          )}
        </div>

        <div className="flex gap-2 mb-6">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-4">
          {filteredMaterials.map(material => (
            <div key={material.id} className="relative">
              <MaterialCard material={material} />
              {user?.role === "Admin" && (
                <button
                  onClick={() => deleteMaterial(material.id)}
                  className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white p-1 rounded-full"
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-4">📚</div>
            <p>No materials found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Upload Material Form for Admin */}
      {showUploadForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Upload New Material</h3>
            <form onSubmit={handleAddMaterial} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  value={newMaterial.title}
                  onChange={e => setNewMaterial({...newMaterial, title: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={newMaterial.type}
                  onChange={e => setNewMaterial({...newMaterial, type: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                >
                  <option value="Aptitude">Aptitude</option>
                  <option value="Coding">Coding</option>
                  <option value="HR">HR</option>
                  <option value="Resume">Resume</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={newMaterial.description}
                  onChange={e => setNewMaterial({...newMaterial, description: e.target.value})}
                  rows="3"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold"
                >
                  Upload
                </button>
                <button
                  type="button"
                  onClick={() => setShowUploadForm(false)}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 rounded-lg font-semibold"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MaterialsPage;