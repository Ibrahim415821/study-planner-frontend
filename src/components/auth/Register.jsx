import React, { useState } from 'react';
import { User, Mail, Lock } from 'lucide-react';

export default function Register({ onRegister }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // For demo: pass user object. Replace with real registration call.
    onRegister({ name: name || email.split('@')[0], email });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center space-x-2 border rounded px-3 py-2">
            <User className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-900 dark:text-gray-100"
              required
            />
          </div>
          <div className="flex items-center space-x-2 border rounded px-3 py-2">
            <Mail className="w-5 h-5 text-gray-400" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-900 dark:text-gray-100"
              required
            />
          </div>
          <div className="flex items-center space-x-2 border rounded px-3 py-2">
            <Lock className="w-5 h-5 text-gray-400" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-900 dark:text-gray-100"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Register
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center">
          Already have an account?{' '}
          <span className="text-indigo-600 cursor-pointer" onClick={() => onRegister('login')}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
