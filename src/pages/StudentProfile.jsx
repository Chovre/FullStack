import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

function StudentProfile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: user.name,
    email: user.email,
    phone: "+91 9876543210",
    college: "SRM Institute of Science and Technology",
    branch: user.branch,
    cgpa: user.cgpa,
    backlogs: user.backlogs,
    year: "2025",
    skills: ["JavaScript", "React", "Node.js", "Python", "MongoDB"],
    projects: [
      {
        title: "E-Commerce Platform",
        description: "Full-stack e-commerce application with React and Node.js",
        duration: "6 months",
        technologies: ["React", "Node.js", "MongoDB", "Express"]
      },
      {
        title: "AI Chatbot",
        description: "Intelligent chatbot using NLP and machine learning",
        duration: "3 months",
        technologies: ["Python", "TensorFlow", "NLTK"]
      }
    ]
  });

  const handleSaveProfile = () => {
    setIsEditing(false);
    // In a real app, you would make an API call here
    console.log("Profile saved:", profile);
  };

  const addSkill = (skill) => {
    if (skill && !profile.skills.includes(skill)) {
      setProfile({...profile, skills: [...profile.skills, skill]});
    }
  };

  const removeSkill = (skillToRemove) => {
    setProfile({...profile, skills: profile.skills.filter(skill => skill !== skillToRemove)});
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Student Profile</h1>
        <p className="text-blue-100">Manage your personal information and academic details</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Personal Information</h3>
              <button 
                onClick={() => setIsEditing(!isEditing)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium"
              >
                {isEditing ? "Cancel" : "Edit Profile"}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  value={profile.name}
                  onChange={e => setProfile({...profile, name: e.target.value})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  value={profile.email}
                  onChange={e => setProfile({...profile, email: e.target.value})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  value={profile.phone}
                  onChange={e => setProfile({...profile, phone: e.target.value})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">College</label>
                <input
                  value={profile.college}
                  onChange={e => setProfile({...profile, college: e.target.value})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                />
              </div>
            </div>
          </div>

          {/* Academic Details */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Academic Details</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                <select
                  value={profile.branch}
                  onChange={e => setProfile({...profile, branch: e.target.value})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                >
                  <option value="CSE">Computer Science</option>
                  <option value="ECE">Electronics</option>
                  <option value="IT">Information Technology</option>
                  <option value="EEE">Electrical</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  value={profile.cgpa}
                  onChange={e => setProfile({...profile, cgpa: parseFloat(e.target.value)})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Backlogs</label>
                <input
                  type="number"
                  value={profile.backlogs}
                  onChange={e => setProfile({...profile, backlogs: parseInt(e.target.value)})}
                  disabled={!isEditing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg disabled:bg-gray-100"
                />
              </div>
            </div>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Technical Skills</h3>
            <div className="flex flex-wrap gap-2 mb-4">
              {profile.skills.map((skill, index) => (
                <span key={index} className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                  {skill}
                  {isEditing && (
                    <button 
                      onClick={() => removeSkill(skill)}
                      className="ml-2 text-blue-400 hover:text-blue-600"
                    >
                      ×
                    </button>
                  )}
                </span>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add a skill..."
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      addSkill(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
                />
                <button 
                  onClick={() => {
                    const input = document.querySelector('input[placeholder="Add a skill..."]');
                    addSkill(input.value);
                    input.value = '';
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg"
                >
                  Add
                </button>
              </div>
            )}
          </div>

          {isEditing && (
            <div className="flex justify-end">
              <button 
                onClick={handleSaveProfile}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Profile Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
              {profile.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{profile.name}</h3>
            <p className="text-gray-600 text-sm">{profile.branch} Student</p>
            <p className="text-gray-500 text-sm mt-2">{profile.college}</p>
            
            <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="bg-blue-50 p-2 rounded">
                <div className="font-semibold text-blue-600">{profile.cgpa}</div>
                <div className="text-gray-600">CGPA</div>
              </div>
              <div className="bg-green-50 p-2 rounded">
                <div className="font-semibold text-green-600">{profile.backlogs}</div>
                <div className="text-gray-600">Backlogs</div>
              </div>
            </div>
          </div>

          {/* Resume Status */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Resume Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Resume Score</span>
                <span className="font-semibold text-green-600">78%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{width: '78%'}}></div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ATS Compatibility</span>
                <span className="font-semibold text-blue-600">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
              </div>
              
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium mt-4">
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;