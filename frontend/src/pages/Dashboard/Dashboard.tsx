import React, { useState, useEffect } from 'react';
import StatsCard from '../../components/StatsCard/StatsCard';
import ProvinceCard from '../../components/ProvinceCard/ProvinceCard';
import InstitutionCard from '../../components/InstitutionCard/InstitutionCard';
import { FiHome, FiBookOpen } from 'react-icons/fi';
import './Dashboard.css';

interface Program {
  id: number;
  schoolName: string;
  province: string;
  institutionType: string;
  programName: string;
  degreeLevel: string;
  status: string;
  dateAdded: string;
}

const Dashboard: React.FC = () => {
  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    const loadPrograms = () => {
      const storedPrograms = localStorage.getItem('uploadedPrograms');
      if (storedPrograms) {
        setPrograms(JSON.parse(storedPrograms));
      }
    };

    loadPrograms();

    // Listen for storage changes (when upload happens from Header)
    const handleStorageChange = () => {
      loadPrograms();
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Calculate statistics from uploaded programs
  const totalPrograms = programs.length;
  const uniqueSchools = new Set(programs.map(p => p.schoolName)).size;

  // Count programs by province
  const provinceStats = {
    'Oriental Mindoro': programs.filter(p => p.province === 'Oriental Mindoro').length,
    'Occidental Mindoro': programs.filter(p => p.province === 'Occidental Mindoro').length,
    'Marinduque': programs.filter(p => p.province === 'Marinduque').length,
    'Romblon': programs.filter(p => p.province === 'Romblon').length,
    'Palawan': programs.filter(p => p.province === 'Palawan').length,
  };

  // Count programs by institution type
  const institutionStats = {
    'LUC': programs.filter(p => p.institutionType === 'LUC').length,
    'SUC': programs.filter(p => p.institutionType === 'SUC').length,
    'Private': programs.filter(p => p.institutionType === 'Private').length,
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard Overview</h1>
        <p className="dashboard-subtitle">
          Monitor and manage educational programs across MIMAROPA region
        </p>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Total Schools"
          value={uniqueSchools > 0 ? uniqueSchools.toString() : "0"}
          subtitle="Across MIMAROPA region"
          icon={<FiHome size={24} />}
          color="#4F46E5"
        />
        <StatsCard
          title="Total Programs"
          value={totalPrograms > 0 ? totalPrograms.toString() : "0"}
          subtitle="Active academic programs"
          icon={<FiBookOpen size={24} />}
          color="#7C3AED"
        />
      </div>

      <div className="content-grid">
        <div className="content-section">
          <div className="section-header">
            <h2 className="section-title">Programs by Province</h2>
            <p className="section-subtitle">Total programs across MIMAROPA provinces</p>
          </div>
          <div className="province-list">
            <ProvinceCard
              name="Oriental Mindoro"
              schools={12}
              programs={provinceStats['Oriental Mindoro']}
              color="#4F46E5"
            />
            <ProvinceCard
              name="Occidental Mindoro"
              schools={8}
              programs={provinceStats['Occidental Mindoro']}
              color="#7C3AED"
            />
            <ProvinceCard
              name="Marinduque"
              schools={9}
              programs={provinceStats['Marinduque']}
              color="#A855F7"
            />
            <ProvinceCard
              name="Romblon"
              schools={7}
              programs={provinceStats['Romblon']}
              color="#4F46E5"
            />
            <ProvinceCard
              name="Palawan"
              schools={8}
              programs={provinceStats['Palawan']}
              color="#10B981"
            />
          </div>
        </div>

        <div className="content-section">
          <div className="section-header">
            <h2 className="section-title">Institution Types</h2>
            <p className="section-subtitle">Breakdown by institution classification</p>
          </div>
          <div className="institution-list">
            <InstitutionCard
              name="LUC"
              subtitle="Local University Colleges"
              programs={0}
              totalPrograms={institutionStats['LUC']}
              color="#059669"
            />
            <InstitutionCard
              name="SUC"
              subtitle="State University Colleges"
              programs={0}
              totalPrograms={institutionStats['SUC']}
              color="#DC2626"
            />
            <InstitutionCard
              name="Private"
              subtitle="Private Institutions"
              programs={0}
              totalPrograms={institutionStats['Private']}
              color="#DB2777"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
