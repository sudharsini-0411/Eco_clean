import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassButton, Input, Select } from '../components/UIComponents';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    ward: '',
    role: 'citizen',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-800 bg-opacity-50 backdrop-blur-md border border-slate-700 rounded-2xl p-8"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">♻️ CleanLoop AI</h1>
          <p className="text-slate-400">Join our green community</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <Select
            label="Ward"
            name="ward"
            value={formData.ward}
            onChange={handleChange}
            options={[
              { value: '', label: 'Select your ward' },
              { value: 'ward1', label: 'Ward 1 - Anna Nagar' },
              { value: 'ward2', label: 'Ward 2 - T. Nagar' },
              { value: 'ward3', label: 'Ward 3 - Kilpauk' },
              { value: 'ward4', label: 'Ward 4 - Nungambakkam' },
            ]}
            required
          />

          <Select
            label="Join As"
            name="role"
            value={formData.role}
            onChange={handleChange}
            options={[
              { value: 'citizen', label: 'Citizen' },
              { value: 'officer', label: 'Sanitation Officer' },
            ]}
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="••••••••"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <label className="flex items-start gap-2 text-slate-400 cursor-pointer text-sm">
            <input type="checkbox" className="w-4 h-4 mt-1" required />
            <span>I agree to the Terms of Service and Privacy Policy</span>
          </label>

          <GlassButton type="submit" className="w-full">
            Create Account
          </GlassButton>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-600" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-slate-800 text-slate-400">Or sign up with</span>
          </div>
        </div>

        <GlassButton variant="secondary" className="w-full flex items-center justify-center gap-2">
          🔵 Google
        </GlassButton>

        <p className="text-center text-slate-400 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-green-400 hover:text-green-300 font-medium">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
