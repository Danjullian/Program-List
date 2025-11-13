import React from 'react';
import './StatsCard.css';

interface StatsCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, subtitle, icon, color }) => {
  return (
    <div className="stats-card">
      <div className="stats-card-content">
        <div className="stats-card-info">
          <h3 className="stats-card-title">{title}</h3>
          <p className="stats-card-value">{value}</p>
          <p className="stats-card-subtitle">{subtitle}</p>
        </div>
        <div 
          className="stats-card-icon" 
          style={{ backgroundColor: color }}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
