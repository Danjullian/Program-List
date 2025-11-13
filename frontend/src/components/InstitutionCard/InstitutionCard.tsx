import React from 'react';
import { FiBook } from 'react-icons/fi';
import './InstitutionCard.css';

interface InstitutionCardProps {
  name: string;
  subtitle: string;
  programs: number;
  totalPrograms: number;
  color: string;
}

const InstitutionCard: React.FC<InstitutionCardProps> = ({ 
  name, 
  subtitle, 
  programs, 
  totalPrograms, 
  color 
}) => {
  return (
    <div className="institution-card">
      <div 
        className="institution-card-icon" 
        style={{ backgroundColor: color }}
      >
        <FiBook size={20} color="white" />
      </div>
      <div className="institution-card-content">
        <div className="institution-card-info">
          <h3 className="institution-card-name">{name}</h3>
          <p className="institution-card-subtitle">{subtitle}</p>
        </div>
        <div className="institution-card-programs">
          <span className="programs-count">{programs}</span>
          <span className="programs-total">{totalPrograms} programs</span>
        </div>
      </div>
    </div>
  );
};

export default InstitutionCard;
