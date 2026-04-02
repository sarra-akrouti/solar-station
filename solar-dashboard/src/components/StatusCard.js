import React from 'react';
import { Battery, Sun, Thermometer, Cloud } from 'lucide-react';

const iconMap = {
  battery: Battery,
  sun: Sun,
  thermometer: Thermometer,
  cloud: Cloud
};

function StatusCard({ title, value, subValue, icon, color }) {
  const Icon = iconMap[icon] || Battery;

  return (
    <div className="status-card">
      <div className="card-header">
        <Icon color={color} size={32} />
        <h3>{title}</h3>
      </div>
      <div className="card-value" style={{ color }}>
        {value}
      </div>
      <div className="card-subvalue">
        {subValue}
      </div>
    </div>
  );
}

export default StatusCard;