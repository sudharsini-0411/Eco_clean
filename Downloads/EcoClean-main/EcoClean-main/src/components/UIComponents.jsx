import React from 'react';
import { motion } from 'framer-motion';

// Stat Card Component
export const StatCard = ({ icon: Icon, label, value, trend, trendUp, color }) => {
  return (
    <motion.div
      whileHover={{ translateY: -5 }}
      className="bg-slate-800 border border-slate-700 rounded-lg p-6 backdrop-blur-sm hover:border-slate-600 transition"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm mb-2">{label}</p>
          <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>
          <p className={`text-sm ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
            {trend} {trendUp ? '↑' : '↓'} this week
          </p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

// Glass Button Component
export const GlassButton = ({ children, onClick, className = '', variant = 'primary' }) => {
  const baseClass = 'px-6 py-2 rounded-lg font-medium transition backdrop-blur-sm';
  
  const variants = {
    primary: 'bg-green-500 hover:bg-green-600 text-white',
    secondary: 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600',
    outline: 'border-2 border-green-500 text-green-400 hover:bg-green-500 hover:text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`${baseClass} ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
};

// Glass Card Component
export const GlassCard = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-slate-800 bg-opacity-50 backdrop-blur-md border border-slate-700 rounded-xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

// Badge Component
export const Badge = ({ children, variant = 'default', size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1 text-sm';
  const variants = {
    default: 'bg-slate-700 text-slate-200',
    success: 'bg-green-900 text-green-200',
    warning: 'bg-yellow-900 text-yellow-200',
    danger: 'bg-red-900 text-red-200',
  };

  return (
    <span className={`rounded-full ${sizeClass} ${variants[variant]} inline-block`}>
      {children}
    </span>
  );
};

// Loading Spinner
export const Spinner = ({ size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';
  
  return (
    <div className={`${sizeClass} border-2 border-slate-700 border-t-green-500 rounded-full animate-spin`} />
  );
};

// Avatar Component
export const Avatar = ({ name, image, size = 'md' }) => {
  const sizeClass = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-10 h-10';
  
  return (
    <div className={`${sizeClass} rounded-full bg-green-500 flex items-center justify-center font-bold text-white`}>
      {image ? <img src={image} alt={name} className="rounded-full w-full h-full object-cover" /> : name.charAt(0)}
    </div>
  );
};

// Notification/Toast Component
export const Notification = ({ message, type = 'info', onClose }) => {
  const bgColor = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    warning: 'bg-yellow-500',
    info: 'bg-blue-500',
  }[type];

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={`${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center justify-between`}
    >
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 font-bold">×</button>
    </motion.div>
  );
};

// Input Component
export const Input = ({ label, type = 'text', placeholder, value, onChange, ...props }) => {
  return (
    <div className="mb-4">
      {label && <label className="block text-slate-200 text-sm mb-2">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none transition"
        {...props}
      />
    </div>
  );
};

// Select Component
export const Select = ({ label, options, value, onChange, ...props }) => {
  return (
    <div className="mb-4">
      {label && <label className="block text-slate-200 text-sm mb-2">{label}</label>}
      <select
        value={value}
        onChange={onChange}
        className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:border-green-500 focus:outline-none transition"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
