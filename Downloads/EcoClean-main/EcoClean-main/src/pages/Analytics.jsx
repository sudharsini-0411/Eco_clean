import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, GlassButton } from '../components/UIComponents';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Filter } from 'lucide-react';
import { AnalyticsMap } from '../components/Map';

const trendData = [
  { week: 'W1', complaints: 120, resolved: 98 },
  { week: 'W2', complaints: 145, resolved: 132 },
  { week: 'W3', complaints: 168, resolved: 145 },
  { week: 'W4', complaints: 156, resolved: 142 },
];

const wardData = [
  { ward: 'Ward 1', complaints: 245, completion: 92 },
  { ward: 'Ward 2', complaints: 198, completion: 88 },
  { ward: 'Ward 3', complaints: 167, completion: 85 },
  { ward: 'Ward 4', complaints: 234, completion: 90 },
];

export default function Analytics() {
  const [filters, setFilters] = useState({});

  const setFilter = (key, val) => setFilters(prev => ({ ...prev, [key]: val || undefined }));

  const selectStyle = { background: '#1e293b', color: '#f1f5f9', border: '1px solid #334155', borderRadius: 8, padding: '6px 10px', fontSize: 13, cursor: 'pointer' };
  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Analytics Dashboard</h1>
            <p className="text-slate-400">Track complaints, trends, and performance metrics.</p>
          </div>
          <GlassButton className="flex items-center gap-2">
            <Download className="w-4 h-4" /> Export Report
          </GlassButton>
        </div>
      </motion.div>

      {/* Hotspot Map */}
      <GlassCard className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2"><Filter className="w-5 h-5 text-green-400" /> Garbage Hotspot Map</h2>
          <div className="flex flex-wrap gap-2">
            <select style={selectStyle} onChange={e => setFilter('wasteType', e.target.value)}>
              <option value="">All Waste Types</option>
              {['Plastic', 'Organic', 'E-Waste', 'Construction', 'Biomedical'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select style={selectStyle} onChange={e => setFilter('severity', e.target.value)}>
              <option value="">All Severities</option>
              {['Critical', 'High', 'Medium', 'Low'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select style={selectStyle} onChange={e => setFilter('status', e.target.value)}>
              <option value="">All Statuses</option>
              {['pending', 'in-progress', 'resolved'].map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select style={selectStyle} onChange={e => setFilter('area', e.target.value)}>
              <option value="">All Wards</option>
              {['Anna Nagar', 'T Nagar', 'Velachery', 'Guindy', 'Egmore'].map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <button style={{ ...selectStyle, background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)' }} onClick={() => setFilters({})}>Reset</button>
          </div>
        </div>
        <AnalyticsMap filters={filters} />
      </GlassCard>

      {/* Trends */}
      <GlassCard className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-6">Weekly Trends</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            <Legend />
            <Line type="monotone" dataKey="complaints" stroke="#EF4444" strokeWidth={2} />
            <Line type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Ward Comparison */}
      <GlassCard className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-6">Ward-wise Performance</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={wardData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
            <XAxis stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            <Legend />
            <Bar dataKey="complaints" fill="#3B82F6" />
            <Bar dataKey="completion" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard>
          <h3 className="text-xl font-bold text-white mb-4">📊 Key Insights</h3>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li>✓ Complaints ↑ 18% this month</li>
            <li>✓ Resolution time ↓ 12%</li>
            <li>✓ Ward 1 performs best (92%)</li>
            <li>✓ Peak hours: 10AM-12PM</li>
          </ul>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-bold text-white mb-4">🎯 Top Contributors</h3>
          <ul className="space-y-2">
            {['Priya Singh', 'Arjun Kumar', 'Meera Patel'].map((name, i) => (
              <li key={i} className="flex justify-between text-sm">
                <span className="text-slate-300">{i + 1}. {name}</span>
                <span className="text-green-400">520 pts</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard>
          <h3 className="text-xl font-bold text-white mb-4">📈 Recommendation</h3>
          <p className="text-slate-300 text-sm mb-4">Increase cleaning operations in Ward 3 during peak hours to reduce response time.</p>
          <GlassButton className="w-full text-sm">Generate Full Report</GlassButton>
        </GlassCard>
      </div>
    </div>
  );
}
