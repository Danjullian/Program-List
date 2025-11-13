import React from 'react';
import { FiMapPin } from 'react-icons/fi';
import './ProvinceCard.css';

interface ProvinceCardProps {
  name: string;
  schools: number;
  programs: number;
  color: string;
}

const ProvinceCard: React.FC<ProvinceCardProps> = ({ name, schools, programs, color }) => {
  return (
    <div className="province-card">
      <div 
        className="province-card-icon" 
        style={{ backgroundColor: color }}
      >
        <FiMapPin size={20} color="white" />
      </div>
      <div className="province-card-content">
        <div className="province-card-info">
          <h3 className="province-card-name">{name}</h3>
          <p className="province-card-schools">{schools} schools</p>
        </div>
        <div className="province-card-programs">
          <span className="programs-count">{programs}</span>
          <span className="programs-label">programs</span>
        </div>
      </div>
    </div>
  );
};

export default ProvinceCard;
