import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Settings() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("account");
  const [settings, setSettings] = useState({
    notifications: {
      emailNotifications: true,
      driveAlerts: true,
      resumeUpdates: true,
      newsletter: false
    },
    appearance: {
      theme: "light",
      compactMode: false,
      highContrast: false
    },
    privacy: {
      profileVisibility: "public",
      showResumeScore: true,
      allowMessages: true
    }
  });

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Placify</h1>
          <p className="text-gray-600">Manage your account settings and preferences</p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">Navigation</h3>
              
              <nav className="space-y-2">
                {[
                  { id: "dashboard", label: "Dashboard", icon: "📊", active: false },
                  { id: "students", label: "Student Management", icon: "👥", active: true },
                  { id: "materials", label: "Manage Materials", icon: "📚", active: false },
                  { id: "drives", label: "Manage Drives", icon: "🏢", active: false },
                  { id: "analytics", label: "Analytics", icon: "📈", active: false },
                  { id: "settings", label: "Settings", icon: "⚙️", active: true }
                ].map((item) => (
                  <button
                    key={item.id}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all ${
                      item.active 
                        ? "bg-blue-50 text-blue-700 border border-blue-200" 
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                    {item.active && (
                      <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></span>
                    )}
                  </button>
                ))}
              </nav>

              <div className="my-6 border-t border-gray-200"></div>

              <h3 className="text-lg font-semibold text-gray-900 mb-4">Settings</h3>
              
              <nav className="space-y-2">
                {[
                  { id: "notifications", label: "Notification", icon: "🔔", active: false },
                  { id: "appearance", label: "Appearance", icon: "🎨", active: false },
                  { id: "privacy", label: "Privacy", icon: "🔒", active: false },
                  { id: "account", label: "Account", icon: "👤", active: true }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all ${
                      activeTab === item.id
                        ? "bg-blue-50 text-blue-700 border border-blue-200" 
                        : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                    {activeTab === item.id && (
                      <span className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></span>
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Settings</h2>
                <p className="text-gray-600">Manage your account information and security settings</p>
              </div>

              {activeTab === "account" && (
                <div className="space-y-8">
                  {/* Account Information */}
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-gray-900">Account Information</h3>
                      <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                        Edit Profile
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <span className="text-gray-900 font-medium">{user?.name || "dev"}</span>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <span className="text-gray-900 font-medium">{user?.email || "dev@gmail.com"}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <span className="text-gray-900 font-medium capitalize">{user?.role || "Student"}</span>
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Member Since</label>
                          <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                            <span className="text-gray-900 font-medium">2024</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Danger Zone */}
                  <div className="border-t border-gray-200 pt-8">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-red-700 mb-1">Danger Zone</h3>
                        <p className="text-gray-600 text-sm">
                          Permanently delete your account and all data
                        </p>
                      </div>
                      <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Preferences</h3>
                  {Object.entries(settings.notifications).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                      <div>
                        <div className="font-medium text-gray-800 capitalize">
                          {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">
                          {key === "emailNotifications" && "Receive email notifications about important updates"}
                          {key === "driveAlerts" && "Get alerts when new company drives are posted"}
                          {key === "resumeUpdates" && "Notifications about resume analysis and improvements"}
                          {key === "newsletter" && "Weekly newsletter with placement tips and resources"}
                        </div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={value}
                          onChange={(e) => updateSetting("notifications", key, e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "appearance" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Appearance Settings</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                        <select
                          value={settings.appearance.theme}
                          onChange={(e) => updateSetting("appearance", "theme", e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="light">Light</option>
                          <option value="dark">Dark</option>
                          <option value="auto">Auto</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {Object.entries(settings.appearance)
                        .filter(([key]) => key !== "theme")
                        .map(([key, value]) => (
                          <div key={key} className="flex items-center justify-between">
                            <div>
                              <div className="font-medium text-gray-800 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                              </div>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={value}
                                onChange={(e) => updateSetting("appearance", key, e.target.checked)}
                                className="sr-only peer"
                              />
                              <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                            </label>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "privacy" && (
                <div className="space-y-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Profile Visibility</label>
                      <select
                        value={settings.privacy.profileVisibility}
                        onChange={(e) => updateSetting("privacy", "profileVisibility", e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="public">Public - Visible to all users</option>
                        <option value="students">Students Only - Visible to other students</option>
                        <option value="private">Private - Only visible to you</option>
                      </select>
                    </div>
                    
                    {Object.entries(settings.privacy)
                      .filter(([key]) => key !== "profileVisibility")
                      .map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                          <div>
                            <div className="font-medium text-gray-800 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                            </div>
                            <div className="text-sm text-gray-600 mt-1">
                              {key === "showResumeScore" && "Allow others to see your resume score"}
                              {key === "allowMessages" && "Allow other users to send you messages"}
                            </div>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={(e) => updateSetting("privacy", key, e.target.checked)}
                              className="sr-only peer"
                            />
                            <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;