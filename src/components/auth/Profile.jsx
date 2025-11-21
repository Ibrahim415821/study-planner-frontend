import React, { useState } from 'react';
import { User, Mail, LogOut, Edit2, Check } from 'lucide-react';

export default function Profile({ user, courses, sessions, goals, onLogout, updateUser }) {
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  const completedSessions = sessions.filter(s => s.completed).length;
  const totalHours = courses.reduce((sum, c) => sum + (c.totalHours || 0), 0);
  const activeGoals = goals.filter(g => !g.completed).length;

  const handleSave = () => {
    updateUser({ ...user, name, email });
    setEditMode(false);
  };

  return (
    <div className="max-w-3xl mx-auto mt-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Profile</h2>
        <button onClick={onLogout} className="flex items-center space-x-1 text-red-600 hover:text-red-800">
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>

      <div className="flex items-center space-x-6">
        <div className="bg-gray-200 dark:bg-gray-700 rounded-full w-24 h-24 flex items-center justify-center text-gray-500">
          <User className="w-12 h-12" />
        </div>

        <div className="flex-1 space-y-2">
          {editMode ? (
            <div className="space-y-2">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border px-3 py-2 rounded-lg bg-white dark:bg-gray-800" />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border px-3 py-2 rounded-lg bg-white dark:bg-gray-800" />
              <div className="flex space-x-2">
                <button onClick={handleSave} className="flex items-center space-x-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                  <Check className="w-4 h-4" />
                  <span>Save</span>
                </button>
                <button onClick={() => setEditMode(false)} className="px-4 py-2 border rounded-lg">Cancel</button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{user.name}</h3>
              <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
              <button onClick={() => setEditMode(true)} className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 mt-2">
                <Edit2 className="w-4 h-4" />
                <span>Edit</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-indigo-50 dark:bg-indigo-900 rounded-lg p-4">
          <p className="text-gray-500 dark:text-gray-200">Total Hours</p>
          <p className="text-2xl font-bold">{totalHours}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-900 rounded-lg p-4">
          <p className="text-gray-500 dark:text-gray-200">Completed Sessions</p>
          <p className="text-2xl font-bold">{completedSessions}</p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900 rounded-lg p-4">
          <p className="text-gray-500 dark:text-gray-200">Active Goals</p>
          <p className="text-2xl font-bold">{activeGoals}</p>
        </div>
      </div>
    </div>
  );
}
