import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, LogOut, Moon, Sun } from 'lucide-react';

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: '/dashboard', label: '🏠 Dashboard', icon: '📊' },
    { path: '/report', label: '📤 Report Waste', icon: '📸' },
    { path: '/complaint/1', label: '📋 My Complaints', icon: '🔍' },
    { path: '/analytics', label: '📊 Analytics', icon: '📈' },
    { path: '/chat', label: '🤖 AI Assistant', icon: '💬' },
    { path: '/rewards', label: '🏆 Rewards', icon: '⭐' },
    { path: '/officer', label: '👮 Officer Portal', icon: '🛡️' },
  ];

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-slate-800 border-b border-slate-700 z-40 flex items-center px-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-700 rounded-lg transition"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6 text-white" />
              ) : (
                <Menu className="w-6 h-6 text-white" />
              )}
            </button>
            <Link to="/" className="text-2xl font-bold text-white hover:text-green-400 transition">
              ♻️ CleanLoop AI
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Search..."
              className="hidden md:block bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
            />
            <button className="relative p-2 hover:bg-slate-700 rounded-lg transition">
              <span className="text-xl">🔔</span>
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 hover:bg-slate-700 rounded-lg transition">
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-300" />
              )}
            </button>
            <div className="flex items-center gap-2 pl-4 border-l border-slate-700">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-sm">
                S
              </div>
              <div className="hidden md:block">
                <p className="text-white text-sm font-semibold">Sneha</p>
                <p className="text-slate-400 text-xs">Citizen</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <motion.div
        initial={{ x: -280 }}
        animate={{ x: sidebarOpen ? 0 : -280 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-16 h-screen w-64 bg-slate-800 border-r border-slate-700 z-30"
      >
        <div className="flex flex-col h-full">
          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {menuItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <motion.div
                  whileHover={{ translateX: 5 }}
                  className={`px-4 py-3 rounded-lg transition flex items-center gap-3 cursor-pointer ${
                    isActive(item.path)
                      ? 'bg-green-600 text-white'
                      : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </motion.div>
              </Link>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="p-4 border-t border-slate-700">
            <div className="bg-slate-700 rounded-lg p-4 mb-4">
              <p className="text-white font-semibold mb-2">🌿 Keep your city clean & green</p>
              <p className="text-slate-400 text-sm mb-3">Report waste and earn rewards!</p>
              <Link to="/report">
                <button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition">
                  Report Waste Now
                </button>
              </Link>
            </div>
            <button className="w-full flex items-center gap-2 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Main content padding */}
      <div className="pt-16" />
    </>
  );
}
