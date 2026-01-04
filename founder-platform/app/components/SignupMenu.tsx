'use client';

import { useState } from 'react';
import axios from 'axios';

export default function SignupMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    userType: 'founder',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/signup', formData);
      setMessage('Signup successful! Check your email.');
      setFormData({ email: '', name: '', userType: 'founder' });
      setTimeout(() => setIsOpen(false), 2000);
    } catch (error) {
      setMessage('Signup failed. Please try again.');
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-6 top-6 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all z-50"
      >
        {isOpen ? 'Close' : 'Get Started'}
      </button>

      {isOpen && (
        <div className="fixed right-6 top-20 w-96 bg-white rounded-xl shadow-2xl p-8 z-50">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Join FounderHub</h2>
          <p className="text-gray-600 text-sm mb-6">Connect with founders, investors & opportunities</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">I am a:</label>
              <select
                name="userType"
                value={formData.userType}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="founder">Founder</option>
                <option value="investor">Investor</option>
                <option value="student">Student</option>
                <option value="mentor">Mentor</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-2 rounded-lg hover:shadow-lg transition-all"
            >
              Sign Up Free
            </button>

            {message && <p className="text-sm text-center text-gray-700">{message}</p>}

            <p className="text-xs text-gray-500 text-center">
              By signing up, you agree to our Terms of Service
            </p>
          </form>
        </div>
      )}
    </>
  );
}
