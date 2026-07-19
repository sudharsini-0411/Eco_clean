import React from 'react';
import { motion } from 'framer-motion';
import { GlassCard, Badge } from '../components/UIComponents';
import { CheckCircle, Clock } from 'lucide-react';
import { ComplaintTrackingMap } from '../components/Map';

export default function ComplaintTracking() {
  const complaint = {
    id: 'CNT2024001',
    location: 'Anna Nagar, Street 5',
    area: 'Anna Nagar',
    lat: 13.0850,
    lng: 80.2101,
    type: 'Overflowing Bin',
    status: 'in-progress',
    reportedDate: '2024-01-15',
    timeline: [
      { step: 'Submitted', date: '2024-01-15 10:30 AM', completed: true },
      { step: 'Assigned', date: '2024-01-15 11:00 AM', completed: true },
      { step: 'Cleaning Started', date: '2024-01-15 02:00 PM', completed: true },
      { step: 'AI Photo Verification', date: 'Pending', completed: false },
      { step: 'Completed', date: '-', completed: false },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Track Your Complaint</h1>
        <p className="text-slate-400">Complaint ID: {complaint.id}</p>
      </motion.div>

      {/* Tracking Map */}
      <GlassCard className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-4">📍 Live Tracking</h2>
        <ComplaintTrackingMap complaint={complaint} />
        <div className="mt-4 flex items-center gap-3 bg-slate-700 rounded-lg p-3">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <p className="text-slate-300 text-sm">Officer <span className="text-white font-semibold">Ramesh Kumar</span> is en route · <span className="text-green-400 font-semibold">ETA ~8 minutes</span></p>
        </div>
      </GlassCard>

      {/* Status Overview */}
      <GlassCard className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <p className="text-slate-400 mb-2">Location</p>
            <p className="text-white font-semibold">{complaint.location}</p>
          </div>
          <div>
            <p className="text-slate-400 mb-2">Waste Type</p>
            <p className="text-white font-semibold">{complaint.type}</p>
          </div>
          <div>
            <p className="text-slate-400 mb-2">Current Status</p>
            <Badge variant="warning">{complaint.status.toUpperCase()}</Badge>
          </div>
        </div>
      </GlassCard>

      {/* Timeline */}
      <GlassCard>
        <h2 className="text-2xl font-bold text-white mb-8">📋 Complaint Timeline</h2>
        <div className="space-y-6">
          {complaint.timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-6"
            >
              {/* Timeline Dot */}
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ scale: item.completed ? 1 : 0.8 }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                    item.completed ? 'bg-green-500' : 'bg-slate-700'
                  }`}
                >
                  {item.completed ? '✓' : index + 1}
                </motion.div>
                {index < complaint.timeline.length - 1 && (
                  <div className={`w-1 h-16 mt-2 ${item.completed ? 'bg-green-500' : 'bg-slate-700'}`} />
                )}
              </div>

              {/* Timeline Content */}
              <div className="pt-2 pb-6">
                <h3 className={`text-lg font-semibold mb-1 ${item.completed ? 'text-green-400' : 'text-slate-300'}`}>
                  {item.step}
                </h3>
                <p className="text-slate-400 text-sm">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Expected Timeline */}
      <GlassCard className="mt-8">
        <h3 className="text-xl font-bold text-white mb-4">⏱️ Expected Timeline</h3>
        <div className="bg-slate-700 rounded-lg p-4 space-y-2">
          <p className="text-slate-300">
            <span className="text-green-400 font-semibold">Estimated completion:</span> Within 24 hours
          </p>
          <p className="text-slate-300">
            <span className="text-blue-400 font-semibold">Officer assigned:</span> Ramesh Kumar
          </p>
          <p className="text-slate-300">
            <span className="text-purple-400 font-semibold">Ward:</span> Anna Nagar (Ward 1)
          </p>
        </div>
      </GlassCard>
    </div>
  );
}
