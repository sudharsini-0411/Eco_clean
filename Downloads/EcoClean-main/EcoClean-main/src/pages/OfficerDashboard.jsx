import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StatCard, GlassButton, GlassCard, Badge, Input } from '../components/UIComponents';
import { CheckCircle, Clock, MapPin, AlertCircle } from 'lucide-react';

export default function OfficerDashboard() {
  const [complaints, setComplaints] = useState([
    { id: 1, location: 'T. Nagar', type: 'Plastic Waste', status: 'assigned', date: '2024-01-15' },
    { id: 2, location: 'Anna Nagar', type: 'Organic Waste', status: 'in-progress', date: '2024-01-14' },
    { id: 3, location: 'Kilpauk', type: 'E-Waste', status: 'pending', date: '2024-01-13' },
  ]);

  const handleAccept = (id) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: 'in-progress' } : c));
  };

  const handleComplete = (id) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: 'completed' } : c));
  };

  const statusColor = {
    pending: 'bg-yellow-900 text-yellow-200',
    assigned: 'bg-blue-900 text-blue-200',
    'in-progress': 'bg-purple-900 text-purple-200',
    completed: 'bg-green-900 text-green-200',
  };

  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Officer Dashboard</h1>
        <p className="text-slate-400">Manage waste complaints and cleanup operations</p>
      </motion.div>

      {/* Officer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={AlertCircle}
          label="Assigned Complaints"
          value="24"
          trend="+5"
          trendUp={true}
          color="bg-orange-600"
        />
        <StatCard
          icon={Clock}
          label="In Progress"
          value="8"
          trend="+2"
          trendUp={true}
          color="bg-purple-600"
        />
        <StatCard
          icon={CheckCircle}
          label="Completed Today"
          value="12"
          trend="+3"
          trendUp={true}
          color="bg-green-600"
        />
        <StatCard
          icon={MapPin}
          label="Coverage Area"
          value="45%"
          trend="+8"
          trendUp={true}
          color="bg-blue-600"
        />
      </div>

      {/* Complaints List */}
      <GlassCard className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-6">Complaints to Handle</h2>
        <div className="space-y-4">
          {complaints.map((complaint) => (
            <motion.div
              key={complaint.id}
              whileHover={{ translateX: 5 }}
              className="bg-slate-700 rounded-lg p-4 flex items-center justify-between hover:bg-slate-650 transition"
            >
              <div className="flex-1">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{complaint.location}</h3>
                    <p className="text-slate-400 text-sm">{complaint.type}</p>
                    <p className="text-slate-500 text-xs">{complaint.date}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant={complaint.status === 'completed' ? 'success' : complaint.status === 'in-progress' ? 'warning' : 'danger'}>
                  {complaint.status.toUpperCase()}
                </Badge>
                {complaint.status === 'pending' && (
                  <GlassButton onClick={() => handleAccept(complaint.id)} className="text-sm">
                    Accept
                  </GlassButton>
                )}
                {complaint.status === 'in-progress' && (
                  <GlassButton onClick={() => handleComplete(complaint.id)} className="text-sm">
                    Complete
                  </GlassButton>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Upload Photo Section */}
      <GlassCard>
        <h2 className="text-2xl font-bold text-white mb-6">Upload After Cleaning Photo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Input label="Select Complaint ID" type="number" placeholder="Enter complaint ID" />
            <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center cursor-pointer hover:border-green-500 transition">
              <p className="text-slate-400">Drag photo here or click to upload</p>
              <input type="file" className="hidden" accept="image/*" />
            </div>
          </div>
          <div>
            <Input label="Notes" placeholder="Add any additional notes..." />
            <GlassButton className="w-full mt-4">Upload & Verify</GlassButton>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
