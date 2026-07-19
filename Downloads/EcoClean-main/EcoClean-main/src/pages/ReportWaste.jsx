import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard, GlassButton, Input, Select, Badge } from '../components/UIComponents';
import { Upload, MapPin, Navigation, PenLine, CheckCircle } from 'lucide-react';

export default function ReportWaste() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    wasteType: '',
    description: '',
    severity: 'medium',
    image: null,
    location: '',
    coords: null,
  });
  const [preview, setPreview] = useState(null);
  const [locationMode, setLocationMode] = useState(null); // 'auto' | 'manual'
  const [gpsStatus, setGpsStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [manualAddress, setManualAddress] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleAutoLocation = () => {
    setLocationMode('auto');
    setGpsStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setFormData(prev => ({ ...prev, coords, location: `${coords.lat.toFixed(5)}, ${coords.lng.toFixed(5)}` }));
        setGpsStatus('success');
      },
      () => setGpsStatus('error')
    );
  };

  const handleManualSet = () => {
    if (manualAddress.trim()) {
      setFormData(prev => ({ ...prev, location: manualAddress.trim(), coords: null }));
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const resetForm = () => {
    setStep(1);
    setFormData({ wasteType: '', description: '', severity: 'medium', image: null, location: '', coords: null });
    setPreview(null);
    setLocationMode(null);
    setGpsStatus('idle');
    setManualAddress('');
    setSubmitted(false);
  };

  const steps = ['Upload Image', 'Set Location', 'Details & Submit'];

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-900 ml-64 p-8 flex items-center justify-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="text-7xl mb-6">✅</div>
          <h2 className="text-3xl font-bold text-white mb-2">Report Submitted!</h2>
          <p className="text-slate-400 mb-2">Complaint ID: <span className="text-green-400 font-mono">#CNT2024001</span></p>
          <p className="text-slate-400 mb-8">Location: <span className="text-white">{formData.location}</span></p>
          <GlassButton onClick={resetForm}>Submit Another Report</GlassButton>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 ml-64 p-8">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">Report Waste</h1>
        <p className="text-slate-400">Help us keep the city clean. Report any waste you see.</p>
      </motion.div>

      <div className="max-w-2xl">
        {/* Progress Steps */}
        <div className="flex items-center mb-8 gap-2">
          {steps.map((label, i) => {
            const num = i + 1;
            const active = step === num;
            const done = step > num;
            return (
              <React.Fragment key={num}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
                    ${done ? 'bg-green-500 text-white' : active ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400'}`}>
                    {done ? '✓' : num}
                  </div>
                  <span className={`text-xs ${active ? 'text-green-400' : 'text-slate-500'}`}>{label}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mb-4 ${step > num ? 'bg-green-500' : 'bg-slate-700'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Step 1: Upload Image */}
        {step === 1 && (
          <GlassCard>
            <h2 className="text-2xl font-bold text-white mb-6">Step 1: Upload Image</h2>
            <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-green-500 transition mb-6">
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" id="imageInput" />
              <label htmlFor="imageInput" className="cursor-pointer block">
                {preview ? (
                  <div>
                    <img src={preview} alt="Preview" className="max-h-52 mx-auto rounded-lg mb-3" />
                    <p className="text-green-400 text-sm">✅ Image uploaded — click to change</p>
                  </div>
                ) : (
                  <div>
                    <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-300 font-medium">Click to upload image or drag and drop</p>
                    <p className="text-slate-500 text-sm mt-1">PNG, JPG, GIF up to 10MB</p>
                  </div>
                )}
              </label>
            </div>
            <GlassButton
              onClick={() => setStep(2)}
              className="w-full"
              disabled={!preview}
              style={{ opacity: preview ? 1 : 0.4, cursor: preview ? 'pointer' : 'not-allowed' }}
            >
              Next: Set Location
            </GlassButton>
          </GlassCard>
        )}

        {/* Step 2: Location */}
        {step === 2 && (
          <GlassCard>
            <h2 className="text-2xl font-bold text-white mb-2">Step 2: Set Location</h2>
            <p className="text-slate-400 text-sm mb-6">Choose how you want to add the complaint location.</p>

            {/* Show image thumbnail */}
            {preview && (
              <div className="flex items-center gap-3 bg-slate-700 rounded-lg p-3 mb-6">
                <img src={preview} alt="Uploaded" className="w-14 h-14 rounded-lg object-cover" />
                <div>
                  <p className="text-white text-sm font-medium">Image uploaded ✅</p>
                  <p className="text-slate-400 text-xs">{formData.image?.name}</p>
                </div>
              </div>
            )}

            {/* Location mode selector */}
            {!locationMode && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button
                  onClick={handleAutoLocation}
                  className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-slate-600 hover:border-green-500 hover:bg-slate-700 transition text-white group"
                >
                  <Navigation className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-semibold">Auto Detect</p>
                    <p className="text-slate-400 text-xs mt-1">Use live GPS location</p>
                  </div>
                </button>
                <button
                  onClick={() => setLocationMode('manual')}
                  className="flex flex-col items-center gap-3 p-6 rounded-xl border-2 border-slate-600 hover:border-green-500 hover:bg-slate-700 transition text-white group"
                >
                  <PenLine className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform" />
                  <div>
                    <p className="font-semibold">Enter Manually</p>
                    <p className="text-slate-400 text-xs mt-1">Type address or area</p>
                  </div>
                </button>
              </div>
            )}

            {/* Auto GPS status */}
            {locationMode === 'auto' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-700 rounded-xl p-5 mb-6">
                {gpsStatus === 'loading' && (
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-slate-500 border-t-green-400 rounded-full animate-spin" />
                    <p className="text-slate-300">Detecting your live location...</p>
                  </div>
                )}
                {gpsStatus === 'success' && (
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <p className="text-green-400 font-semibold">Location Detected!</p>
                    </div>
                    <p className="text-white text-sm font-mono bg-slate-800 rounded-lg px-3 py-2 mb-3">{formData.location}</p>
                    <button onClick={() => { setLocationMode(null); setGpsStatus('idle'); setFormData(prev => ({ ...prev, location: '', coords: null })); }} className="text-slate-400 text-xs hover:text-white underline">
                      Use different method
                    </button>
                  </div>
                )}
                {gpsStatus === 'error' && (
                  <div>
                    <p className="text-red-400 mb-3">❌ GPS access denied or unavailable.</p>
                    <button onClick={() => { setLocationMode(null); setGpsStatus('idle'); }} className="text-slate-400 text-xs hover:text-white underline">
                      Try another method
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* Manual entry */}
            {locationMode === 'manual' && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-700 rounded-xl p-5 mb-6 space-y-3">
                <label className="text-slate-300 text-sm font-medium">Enter address or area name</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Anna Nagar, Chennai"
                    value={manualAddress}
                    onChange={(e) => setManualAddress(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleManualSet()}
                    className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-white placeholder-slate-400 focus:border-green-500 focus:outline-none"
                  />
                  <button
                    onClick={handleManualSet}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 rounded-lg font-medium transition"
                  >
                    Set
                  </button>
                </div>
                {formData.location && (
                  <div className="flex items-center justify-between">
                    <p className="text-green-400 text-sm flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" /> {formData.location}
                    </p>
                    <button onClick={() => { setLocationMode(null); setFormData(prev => ({ ...prev, location: '' })); setManualAddress(''); }} className="text-slate-400 text-xs hover:text-white underline">
                      Change
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            <div className="flex gap-3">
              <GlassButton onClick={() => setStep(1)} variant="secondary" className="flex-1">Back</GlassButton>
              <GlassButton
                onClick={() => setStep(3)}
                className="flex-1"
                style={{ opacity: formData.location ? 1 : 0.4, cursor: formData.location ? 'pointer' : 'not-allowed' }}
                disabled={!formData.location}
              >
                Next: Add Details
              </GlassButton>
            </div>
          </GlassCard>
        )}

        {/* Step 3: Details + Submit */}
        {step === 3 && (
          <GlassCard>
            <h2 className="text-2xl font-bold text-white mb-6">Step 3: Details & Submit</h2>

            {/* Summary bar */}
            <div className="flex items-center gap-3 bg-slate-700 rounded-lg p-3 mb-6">
              <img src={preview} alt="Uploaded" className="w-12 h-12 rounded-lg object-cover" />
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{formData.image?.name}</p>
                <p className="text-green-400 text-xs flex items-center gap-1"><MapPin className="w-3 h-3" />{formData.location}</p>
              </div>
            </div>

            <Select
              label="Waste Type"
              options={[
                { value: '', label: 'Select waste type...' },
                { value: 'plastic', label: 'Plastic Waste' },
                { value: 'organic', label: 'Organic Waste' },
                { value: 'ewaste', label: 'E-Waste' },
                { value: 'construction', label: 'Construction Waste' },
                { value: 'biomedical', label: 'Biomedical Waste' },
              ]}
              value={formData.wasteType}
              onChange={(e) => setFormData(prev => ({ ...prev, wasteType: e.target.value }))}
            />

            <Select
              label="Severity"
              options={[
                { value: 'low', label: 'Low — Minor litter' },
                { value: 'medium', label: 'Medium — Visible waste pile' },
                { value: 'high', label: 'High — Overflowing bin' },
                { value: 'critical', label: 'Critical — Health hazard' },
              ]}
              value={formData.severity}
              onChange={(e) => setFormData(prev => ({ ...prev, severity: e.target.value }))}
            />

            <Input
              label="Description (optional)"
              placeholder="Describe the waste situation..."
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            />

            <div className="flex gap-3 mt-2">
              <GlassButton onClick={() => setStep(2)} variant="secondary" className="flex-1">Back</GlassButton>
              <GlassButton
                onClick={handleSubmit}
                className="flex-1"
                style={{ opacity: formData.wasteType ? 1 : 0.4, cursor: formData.wasteType ? 'pointer' : 'not-allowed' }}
                disabled={!formData.wasteType}
              >
                🚀 Submit Report
              </GlassButton>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  );
}
