import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Badge, GlassButton } from '../components/UIComponents';
import { Trophy, Zap, Award } from 'lucide-react';

export default function Rewards() {
  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">🏆 Rewards & Achievements</h1>
        <p className="text-slate-400">Earn points and badges for keeping our city clean!</p>
      </motion.div>

      {/* Points Card */}
      <GlassCard className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-slate-400 mb-2">Your Green Points</p>
            <h2 className="text-5xl font-bold text-green-400">2,450 ⚡</h2>
            <p className="text-slate-400 mt-2">Rank: Green Champion (Top 5%)</p>
          </div>
          <div className="text-6xl">🌟</div>
        </div>
      </GlassCard>

      {/* Badges */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-white mb-4">🎖️ Eco Badges</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[
            { name: 'First Report', emoji: '📸', unlocked: true },
            { name: 'Ten Reports', emoji: '📷', unlocked: true },
            { name: 'Clean Hero', emoji: '🦸', unlocked: true },
            { name: 'Waste Master', emoji: '👑', unlocked: false },
            { name: 'AI Detective', emoji: '🔍', unlocked: false },
            { name: 'Green Guardian', emoji: '🛡️', unlocked: false },
          ].map((badge, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className={`rounded-lg p-4 text-center ${badge.unlocked ? 'bg-slate-700' : 'bg-slate-800 opacity-50'}`}
            >
              <div className="text-4xl mb-2">{badge.emoji}</div>
              <p className="text-white text-sm font-medium">{badge.name}</p>
              {badge.unlocked && <p className="text-green-400 text-xs mt-1">✓ Unlocked</p>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <GlassCard>
        <h3 className="text-2xl font-bold text-white mb-6">🎯 Global Leaderboard</h3>
        <div className="space-y-3">
          {[
            { rank: 1, name: 'Priya Singh', points: 5200, medal: '🥇' },
            { rank: 2, name: 'Arjun Kumar', points: 4100, medal: '🥈' },
            { rank: 3, name: 'Meera Patel', points: 3800, medal: '🥉' },
            { rank: 4, name: 'You', points: 2450, medal: '4️⃣' },
            { rank: 5, name: 'Rakesh Gupta', points: 2200, medal: '5️⃣' },
          ].map((item) => (
            <motion.div
              key={item.rank}
              whileHover={{ translateX: 5 }}
              className="flex items-center justify-between bg-slate-700 rounded-lg p-4 hover:bg-slate-650 transition"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{item.medal}</span>
                <div>
                  <p className="text-white font-semibold">{item.name}</p>
                  <p className="text-slate-400 text-sm">Rank #{item.rank}</p>
                </div>
              </div>
              <span className="text-green-400 font-bold text-lg">{item.points} ⚡</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
