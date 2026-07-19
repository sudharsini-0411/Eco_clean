import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassButton } from '../components/UIComponents';
import { Leaf, MapPin, BarChart3, Users, ArrowRight } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-4xl mx-auto relative z-10">
          <motion.h1
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Report. Detect. Predict. Clean.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto"
          >
            CleanLoop AI uses advanced technology to detect waste, predict hotspots, and keep our cities clean and beautiful.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex gap-4 justify-center flex-wrap"
          >
            <Link to="/report">
              <GlassButton className="flex items-center gap-2 px-8 py-3 text-lg">
                Report Waste <ArrowRight className="w-5 h-5" />
              </GlassButton>
            </Link>
            <Link to="/dashboard">
              <GlassButton variant="secondary" className="flex items-center gap-2 px-8 py-3 text-lg">
                View Dashboard
              </GlassButton>
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-6xl mt-12">
            🌍♻️🌱
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-slate-800 bg-opacity-50">
        <div className="max-w-6xl mx-auto">
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-4xl font-bold text-white text-center mb-16">
            Powerful Features
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MapPin, title: '📸 Smart Image Detection', desc: 'AI-powered waste classification' },
              { icon: BarChart3, title: '🗺️ Interactive Heatmap', desc: 'Real-time waste density mapping' },
              { icon: ArrowRight, title: '⚡ Real-Time Tracking', desc: 'Track complaints instantly' },
              { icon: Leaf, title: '🌱 Eco Rewards', desc: 'Earn points for reporting' },
              { icon: Users, title: '🤖 AI Assistant', desc: 'Get disposal guidance' },
              { icon: BarChart3, title: '📊 Analytics', desc: 'Detailed insights & reports' },
              { icon: Leaf, title: '🏆 Leaderboards', desc: 'Compete with citizens' },
              { icon: MapPin, title: '🎯 Smart Routes', desc: 'Optimized cleanup routes' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-slate-700 bg-opacity-50 backdrop-blur-md border border-slate-600 rounded-xl p-6 hover:border-green-500 transition"
              >
                <div className="text-4xl mb-4">{feature.title.split(' ')[0]}</div>
                <h3 className="text-white font-bold mb-2">{feature.title.split(' ').slice(1).join(' ')}</h3>
                <p className="text-slate-400 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-16">Our Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '2.5M+', label: 'Waste Reports' },
              { number: '45K+', label: 'Active Citizens' },
              { number: '98%', label: 'Resolution Rate' },
              { number: '890T', label: 'Waste Managed' },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} className="text-center">
                <p className="text-4xl font-bold text-green-400 mb-2">{stat.number}</p>
                <p className="text-slate-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-slate-800 bg-opacity-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Join the Green Revolution</h2>
          <p className="text-slate-400 mb-8">Start making a difference today. Report waste, earn rewards, and help keep our cities clean.</p>
          <Link to="/register">
            <GlassButton className="px-8 py-3 text-lg">Get Started Now</GlassButton>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-12 px-4">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>&copy; 2024 CleanLoop AI. Keeping our cities clean and beautiful. ♻️</p>
        </div>
      </footer>
    </div>
  );
}
