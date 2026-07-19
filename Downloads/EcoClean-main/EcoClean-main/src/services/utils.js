// GPS Location utilities
export const getDeviceLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        resolve({ latitude, longitude });
      },
      (error) => {
        reject(error);
      }
    );
  });
};

// Convert image file to base64
export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// Compress image before upload
export const compressImage = (file, maxWidth = 1024, maxHeight = 1024) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsImage = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d').drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = reader.result;
    };

    reader.onload = () => {
      reader.readAsImage();
    };

    reader.readAsDataURL(file);
  });
};

// Calculate severity score
export const calculateSeverity = (wasteType, quantity, proximity, weather = {}) => {
  let score = 50; // Base score

  // Waste type multiplier
  const typeMultiplier = {
    biomedical: 1.5,
    e_waste: 1.3,
    construction: 1.2,
    plastic: 1.0,
    organic: 0.9,
    overflowing_bin: 1.4,
    illegal_dumping: 1.6,
  };

  score *= typeMultiplier[wasteType] || 1.0;

  // Quantity impact
  if (quantity === 'large') score += 20;
  else if (quantity === 'medium') score += 10;

  // Proximity to sensitive areas (negative is good, waste near schools)
  if (proximity?.nearSchool) score += 15;
  if (proximity?.nearHospital) score += 20;
  if (proximity?.nearPark) score += 10;

  // Weather impact (rain increases severity due to flooding risk)
  if (weather?.rainfallChance > 50) score += 10;

  return Math.min(Math.max(Math.round(score), 1), 100);
};

// Calculate distance between two coordinates (Haversine formula)
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
};

// Detect duplicate complaints
export const isDuplicateComplaint = (newLat, newLon, existingComplaints, threshold = 0.05) => {
  return existingComplaints.some((complaint) => {
    const distance = calculateDistance(
      newLat,
      newLon,
      complaint.location.latitude,
      complaint.location.longitude
    );
    return distance < threshold; // Within 50 meters
  });
};

// Generate complaint ID
export const generateComplaintId = () => {
  return `COMP-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
};

// Format date
export const formatDate = (timestamp) => {
  if (!timestamp) return 'N/A';
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Get status badge color
export const getStatusColor = (status) => {
  const colors = {
    submitted: 'bg-blue-100 text-blue-800',
    assigned: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-purple-100 text-purple-800',
    completed: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

// Get severity color
export const getSeverityColor = (severity) => {
  if (severity < 25) return 'bg-green-100 text-green-800';
  if (severity < 50) return 'bg-yellow-100 text-yellow-800';
  if (severity < 75) return 'bg-orange-100 text-orange-800';
  return 'bg-red-100 text-red-800';
};

// Generate optimized route (simple nearest-neighbor algorithm)
export const generateOptimizedRoute = (complaints) => {
  if (complaints.length === 0) return [];

  const route = [];
  const visited = new Set();
  let current = complaints[0];
  route.push(current);
  visited.add(current.id);

  while (route.length < complaints.length) {
    let nearest = null;
    let minDistance = Infinity;

    complaints.forEach((complaint) => {
      if (!visited.has(complaint.id)) {
        const distance = calculateDistance(
          current.location.latitude,
          current.location.longitude,
          complaint.location.latitude,
          complaint.location.longitude
        );

        if (distance < minDistance) {
          minDistance = distance;
          nearest = complaint;
        }
      }
    });

    if (nearest) {
      route.push(nearest);
      visited.add(nearest.id);
      current = nearest;
    }
  }

  return route;
};

// Predict hotspots (simple clustering)
export const predictHotspots = (complaints, gridSize = 0.01) => {
  const grid = {};

  complaints.forEach((complaint) => {
    const gridX = Math.floor(complaint.location.latitude / gridSize);
    const gridY = Math.floor(complaint.location.longitude / gridSize);
    const key = `${gridX},${gridY}`;

    if (!grid[key]) {
      grid[key] = {
        lat: (gridX + 0.5) * gridSize,
        lon: (gridY + 0.5) * gridSize,
        count: 0,
        severity: 0,
      };
    }

    grid[key].count += 1;
    grid[key].severity += complaint.severity || 50;
  });

  return Object.values(grid)
    .map((hotspot) => ({
      ...hotspot,
      severity: Math.round(hotspot.severity / hotspot.count),
      riskLevel: hotspot.count > 5 ? 'high' : hotspot.count > 3 ? 'medium' : 'low',
    }))
    .sort((a, b) => b.count - a.count);
};

// Voice note to text (using Web Speech API)
export const recordVoiceNote = async (onResult, onError) => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'en-US';

  recognition.onstart = () => {
    console.log('Voice recording started');
  };

  recognition.onend = () => {
    console.log('Voice recording ended');
  };

  recognition.onerror = (event) => {
    console.error('Speech recognition error', event.error);
    onError(event.error);
  };

  recognition.onresult = (event) => {
    let interimTranscript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        onResult(transcript);
      } else {
        interimTranscript += transcript;
      }
    }
  };

  recognition.start();
};

// Export CSV
export const exportToCSV = (data, filename = 'export.csv') => {
  if (!data || data.length === 0) return;

  const keys = Object.keys(data[0]);
  const csv = [
    keys.join(','),
    ...data.map((row) => keys.map((key) => JSON.stringify(row[key])).join(',')),
  ].join('\n');

  const blob = new Blob([csv], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
};
