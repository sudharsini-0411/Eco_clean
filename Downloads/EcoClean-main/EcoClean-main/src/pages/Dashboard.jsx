import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StatCard, GlassCard, Badge } from '../components/UIComponents';
import { AlertCircle, TrendingUp, Clock, Zap, Leaf } from 'lucide-react';
import { DashboardMap } from '../components/Map';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Mon', complaints: 45 },
  { name: 'Tue', complaints: 52 },
  { name: 'Wed', complaints: 48 },
  { name: 'Thu', complaints: 61 },
  { name: 'Fri', complaints: 55 },
  { name: 'Sat', complaints: 67 },
  { name: 'Sun', complaints: 72 },
];

const wasteData = [
  { name: 'Plastic', value: 35, fill: '#EF4444' },
  { name: 'Organic', value: 25, fill: '#F59E0B' },
  { name: 'E-Waste', value: 20, fill: '#8B5CF6' },
  { name: 'Construction', value: 12, fill: '#6B7280' },
  { name: 'Others', value: 8, fill: '#3B82F6' },
];

export default function Dashboard() {
  const [complaints] = useState([
    { id: 1, location: 'T. Nagar', type: 'Overflowing Bin', image: '📸', status: 'resolved' },
    { id: 2, location: 'Anna Nagar', type: 'Illegal Dumping', image: '📸', status: 'in-progress' },
    { id: 3, location: 'Kilpauk', type: 'Plastic Waste', image: '📸', status: 'pending' },
  ]);

  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome back, Sneha! 👋</h1>
        <p className="text-slate-400">Let's keep our city clean and beautiful.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
        <StatCard
          icon={AlertCircle}
          label="Total Complaints"
          value="1,245"
          trend="+12.5%"
          trendUp={true}
          color="bg-red-600"
        />
        <StatCard
          icon={Clock}
          label="Pending"
          value="238"
          trend="+8.6%"
          trendUp={true}
          color="bg-yellow-600"
        />
        <StatCard
          icon={TrendingUp}
          label="Resolved"
          value="1,007"
          trend="+16.4%"
          trendUp={true}
          color="bg-green-600"
        />
        <StatCard
          icon={Zap}
          label="Avg Resolution Time"
          value="2.4 Days"
          trend="-5.2%"
          trendUp={false}
          color="bg-blue-600"
        />
        <StatCard
          icon={Leaf}
          label="Cleanliness Score"
          value="78/100"
          trend="+3.2%"
          trendUp={true}
          color="bg-emerald-600"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Interactive Map */}
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Garbage Hotspots</h2>
            <span className="text-green-400 text-sm">🔴 Live · Chennai</span>
          </div>
          <DashboardMap />
        </GlassCard>

        {/* Recent Complaints */}
        <GlassCard>
          <h2 className="text-xl font-bold text-white mb-4">Recent Complaints</h2>
          <div className="space-y-3">
            {complaints.map((complaint) => (
              <motion.div
                key={complaint.id}
                whileHover={{ translateX: 5 }}
                className="bg-slate-700 rounded-lg p-3 hover:bg-slate-650 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{complaint.image}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium">{complaint.location}</p>
                    <p className="text-slate-400 text-xs truncate">{complaint.type}</p>
                  </div>
                  <Badge variant={complaint.status === 'resolved' ? 'success' : complaint.status === 'in-progress' ? 'warning' : 'danger'} size="sm">
                    {complaint.status}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend Chart */}
        <GlassCard className="lg:col-span-2">
          <h2 className="text-xl font-bold text-white mb-4">Complaints Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
              <Line type="monotone" dataKey="complaints" stroke="#22c55e" strokeWidth={2} dot={{ fill: '#22c55e', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Waste Types */}
        <GlassCard>
          <h2 className="text-xl font-bold text-white mb-4">Waste Types</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={wasteData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {wasteData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Top Dirty Areas */}
        <GlassCard>
          <h2 className="text-xl font-bold text-white mb-4">Top Dirty Areas</h2>
          <div className="space-y-2">
            {[
              { rank: 1, area: 'Anna Nagar', count: 156 },
              { rank: 2, area: 'T. Nagar', count: 132 },
              { rank: 3, area: 'Kilpauk', count: 98 },
              { rank: 4, area: 'Nungambakkam', count: 76 },
              { rank: 5, area: 'Royapettah', count: 54 },
            ].map((item) => (
              <motion.div key={item.rank} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg hover:bg-slate-650 transition">
                <div className="flex items-center gap-3">
                  <span className="text-green-400 font-bold text-lg">{item.rank}</span>
                  <span className="text-white">{item.area}</span>
                </div>
                <span className="text-slate-400 text-sm">{item.count} reports</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Most Active Citizens */}
        <GlassCard>
          <h2 className="text-xl font-bold text-white mb-4">Most Active Citizens</h2>
          <div className="space-y-2">
            {[
              { rank: 1, name: 'Priya Singh', points: 520 },
              { rank: 2, name: 'Arjun Kumar', points: 410 },
              { rank: 3, name: 'Meera Patel', points: 380 },
              { rank: 4, name: 'Rakesh Gupta', points: 290 },
              { rank: 5, name: 'Ananya Verma', points: 210 },
            ].map((item) => (
              <motion.div key={item.rank} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg hover:bg-slate-650 transition">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">
                    {item.rank}
                  </div>
                  <span className="text-white">{item.name}</span>
                </div>
                <span className="text-green-400 font-semibold">{item.points} pts</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
