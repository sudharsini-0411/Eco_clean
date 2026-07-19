export const CHENNAI_CENTER = [13.0827, 80.2707];

export const SAMPLE_COMPLAINTS = [
  { id: 'CNT2024001', lat: 13.0850, lng: 80.2101, area: 'Anna Nagar', wasteType: 'Plastic', severity: 'High', status: 'in-progress', time: '2024-01-15 10:30 AM' },
  { id: 'CNT2024002', lat: 13.0418, lng: 80.2341, area: 'T Nagar', wasteType: 'Organic', severity: 'Medium', status: 'pending', time: '2024-01-15 11:00 AM' },
  { id: 'CNT2024003', lat: 12.9815, lng: 80.2180, area: 'Velachery', wasteType: 'E-Waste', severity: 'Critical', status: 'resolved', time: '2024-01-14 09:00 AM' },
  { id: 'CNT2024004', lat: 13.0067, lng: 80.2206, area: 'Guindy', wasteType: 'Construction', severity: 'Low', status: 'pending', time: '2024-01-15 02:00 PM' },
  { id: 'CNT2024005', lat: 13.0732, lng: 80.2609, area: 'Egmore', wasteType: 'Plastic', severity: 'High', status: 'in-progress', time: '2024-01-15 03:30 PM' },
  { id: 'CNT2024006', lat: 13.0878, lng: 80.2785, area: 'Egmore', wasteType: 'Organic', severity: 'Medium', status: 'resolved', time: '2024-01-13 08:00 AM' },
  { id: 'CNT2024007', lat: 13.0569, lng: 80.2425, area: 'T Nagar', wasteType: 'Biomedical', severity: 'Critical', status: 'in-progress', time: '2024-01-15 04:00 PM' },
  { id: 'CNT2024008', lat: 13.0900, lng: 80.2050, area: 'Anna Nagar', wasteType: 'Plastic', severity: 'Low', status: 'resolved', time: '2024-01-12 10:00 AM' },
  { id: 'CNT2024009', lat: 12.9950, lng: 80.2100, area: 'Velachery', wasteType: 'Organic', severity: 'High', status: 'pending', time: '2024-01-15 05:00 PM' },
  { id: 'CNT2024010', lat: 13.0200, lng: 80.2150, area: 'Guindy', wasteType: 'E-Waste', severity: 'Medium', status: 'in-progress', time: '2024-01-14 01:00 PM' },
];

export const HEATMAP_POINTS = SAMPLE_COMPLAINTS.map(c => {
  const intensityMap = { Critical: 1.0, High: 0.8, Medium: 0.5, Low: 0.3 };
  return [c.lat, c.lng, intensityMap[c.severity] || 0.5];
});

export const SEVERITY_COLORS = { Critical: '#ef4444', High: '#f97316', Medium: '#f59e0b', Low: '#22c55e' };
export const STATUS_COLORS = { resolved: '#22c55e', 'in-progress': '#f59e0b', pending: '#ef4444' };
