import React, { useState, useEffect } from 'react';
import { FiPlusCircle, FiEye, FiUpload } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import './Schools.css';

interface School {
  id: number;
  name: string;
  province: string;
  academicYear: string;
  academicTerm: string;
  headOfInstitution: string;
  registrar: string;
  programs: number;
}

const Schools: React.FC = () => {
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedInstitutionType, setSelectedInstitutionType] = useState<string>('all');
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [hasData, setHasData] = useState<boolean>(false);
  const [schools, setSchools] = useState<School[]>([]);
  const navigate = useNavigate();

  const provinces = ['All Provinces', 'Occidental Mindoro', 'Oriental Mindoro', 'Marinduque', 'Romblon', 'Palawan'];
  const institutionTypes = ['All Institution Type', 'LUC', 'SUC', 'Private'];

  useEffect(() => {
    const checkData = () => {
      const data = localStorage.getItem('uploadedPrograms');
      if (data) {
        const programs = JSON.parse(data);
        setHasData(programs.length > 0);
        
        // Extract unique schools from programs
        const uniqueSchools = programs.reduce((acc: School[], program: any) => {
          const existingSchool = acc.find(s => s.name === program.schoolName);
          if (!existingSchool) {
            acc.push({
              id: acc.length + 1,
              name: program.schoolName || 'Unknown School',
              province: program.province || 'N/A',
              academicYear: '2023 - 2024',
              academicTerm: 'First Semester',
              headOfInstitution: 'N/A',
              registrar: 'N/A',
              programs: programs.filter((p: any) => p.schoolName === program.schoolName).length
            });
          }
          return acc;
        }, []);
        
        setSchools(uniqueSchools);
      } else {
        setHasData(false);
        setSchools([]);
      }
    };

    checkData();

    // Listen for storage changes
    const handleStorageChange = () => {
      checkData();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="schools-page">
      <div className="schools-header">
        <div className="header-content">
          <h1 className="schools-title">Schools Directory</h1>
          <p className="schools-subtitle">
            Educational institution across Mindoro, Marinduque, Romblon, and Palawan
          </p>
        </div>
      </div>

      <div className="schools-filters">
        <div className="filter-group">
          <label className="filter-label">Filter by Province</label>
          <select 
            className="filter-select"
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
          >
            <option value="all">All Provinces</option>
            {provinces.slice(1).map((province) => (
              <option key={province} value={province}>{province}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Institution Type</label>
          <select 
            className="filter-select"
            value={selectedInstitutionType}
            onChange={(e) => setSelectedInstitutionType(e.target.value)}
          >
            {institutionTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Select Schools</label>
          <select 
            className="filter-select"
            value={selectedSchool}
            onChange={(e) => setSelectedSchool(e.target.value)}
          >
            <option value="all">All School</option>
            {hasData && schools.map((school) => (
              <option key={school.id} value={school.id}>{school.name}</option>
            ))}
          </select>
        </div>

        <button className="add-school-btn">
          <FiPlusCircle size={20} />
          Add School
        </button>
      </div>

      {!hasData ? (
        <div className="schools-content">
          <div className="empty-state-message">
            <FiUpload size={48} />
            <h3>No School Data Available</h3>
            <p>Please upload an Excel file from the Home page to view schools.</p>
            <button className="goto-home-btn" onClick={() => navigate('/home')}>
              Go to Home Page
            </button>
          </div>
        </div>
      ) : (
        <div className="schools-content">
          <div className="schools-table-header">
            <h2 className="table-title">All Schools</h2>
            <p className="table-subtitle">{schools.length} schools found</p>
          </div>

          <div className="table-wrapper">
            <table className="schools-table">
              <thead>
                <tr>
                  <th>School Name</th>
                  <th>Province</th>
                  <th>Academic Year</th>
                  <th>Academic Term</th>
                  <th>Head of Institution</th>
                  <th>Registrar</th>
                  <th>Program</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {schools.map((school) => (
                  <tr key={school.id}>
                    <td className="school-name">{school.name}</td>
                    <td>{school.province}</td>
                    <td>{school.academicYear}</td>
                    <td>{school.academicTerm}</td>
                    <td>{school.headOfInstitution}</td>
                    <td>{school.registrar}</td>
                    <td>{school.programs.toLocaleString()}</td>
                    <td>
                      <button className="view-more-btn">
                        <FiEye size={16} />
                        View More
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schools;
