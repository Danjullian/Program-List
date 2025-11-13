import React, { useState, useEffect } from 'react';
import { FiPlusCircle, FiSearch, FiAlertCircle } from 'react-icons/fi';
import { BiEdit } from 'react-icons/bi';
import './Programs.css';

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

const Programs: React.FC = () => {
  const [selectedProvince, setSelectedProvince] = useState<string>('all');
  const [selectedInstitutionType, setSelectedInstitutionType] = useState<string>('all');
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [searchProgram, setSearchProgram] = useState<string>('');
  const [programs, setPrograms] = useState<Program[]>([]);
  const [expandedSchools, setExpandedSchools] = useState<Set<string>>(new Set());

  const toggleSchool = (schoolName: string) => {
    setExpandedSchools(prev => {
      const newSet = new Set(prev);
      if (newSet.has(schoolName)) {
        newSet.delete(schoolName);
      } else {
        newSet.add(schoolName);
      }
      return newSet;
    });
  };

  const provinces = ['All Province', 'Occidental Mindoro', 'Oriental Mindoro', 'Marinduque', 'Romblon', 'Palawan'];
  const institutionTypes = ['All Institution Type', 'LUC', 'SUC', 'Private'];
  const schools = ['All School', 'Mindoro State University', 'Divine Word College'];

  // Load programs from localStorage on mount
  useEffect(() => {
    const loadPrograms = () => {
      const storedPrograms = localStorage.getItem('uploadedPrograms');
      if (storedPrograms) {
        setPrograms(JSON.parse(storedPrograms));
      } else {
        // Initialize with sample data on first load
        const initialData = [
          {
            id: 1,
            schoolName: 'Mindoro State University',
            province: 'Oriental Mindoro',
            institutionType: 'SUC',
            programName: 'Bachelor of Science in Information Technology',
            degreeLevel: 'Bachelor',
            status: 'Modified',
            dateAdded: new Date().toLocaleDateString()
          },
          {
            id: 2,
            schoolName: 'Mindoro State University',
            province: 'Oriental Mindoro',
            institutionType: 'SUC',
            programName: 'Bachelor of Elementary Education',
            degreeLevel: 'Bachelor',
            status: 'New',
            dateAdded: new Date().toLocaleDateString()
          },
          {
            id: 3,
            schoolName: 'Romblon State University',
            province: 'Romblon',
            institutionType: 'SUC',
            programName: 'Bachelor of Science in Marine Biology',
            degreeLevel: 'Bachelor',
            status: 'Existing',
            dateAdded: new Date().toLocaleDateString()
          },
          {
            id: 4,
            schoolName: 'Romblon State University',
            province: 'Romblon',
            institutionType: 'SUC',
            programName: 'Bachelor of Science in Fisheries',
            degreeLevel: 'Bachelor',
            status: 'Modified',
            dateAdded: new Date().toLocaleDateString()
          },
          {
            id: 5,
            schoolName: 'Palawan State University',
            province: 'Palawan',
            institutionType: 'SUC',
            programName: 'Bachelor of Science in Tourism Management',
            degreeLevel: 'Bachelor',
            status: 'New',
            dateAdded: new Date().toLocaleDateString()
          },
          {
            id: 6,
            schoolName: 'Palawan State University',
            province: 'Palawan',
            institutionType: 'SUC',
            programName: 'Bachelor of Science in Hospitality Management',
            degreeLevel: 'Bachelor',
            status: 'Existing',
            dateAdded: new Date().toLocaleDateString()
          }
        ];
        localStorage.setItem('uploadedPrograms', JSON.stringify(initialData));
        setPrograms(initialData);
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

  const filteredPrograms = programs.filter(program => {
    const matchProvince = selectedProvince === 'all' || selectedProvince === 'All Province' || program.province === selectedProvince;
    const matchInstitution = selectedInstitutionType === 'all' || selectedInstitutionType === 'All Institution Type' || program.institutionType === selectedInstitutionType;
    const matchSchool = selectedSchool === 'all' || selectedSchool === 'All School' || program.schoolName === selectedSchool;
    const matchSearch = searchProgram === '' || program.programName.toLowerCase().includes(searchProgram.toLowerCase());
    
    return matchProvince && matchInstitution && matchSchool && matchSearch;
  });

  return (
    <div className="programs-page">
      <div className="programs-header">
        <div className="header-content">
          <h1 className="programs-title">Program List</h1>
          <p className="programs-subtitle">
            Comprehensive student enrollment data with academic and course information
          </p>
        </div>
      </div>

      <div className="programs-filters">
        <div className="filter-group">
          <label className="filter-label">Filter by Province</label>
          <select 
            className="filter-select"
            value={selectedProvince}
            onChange={(e) => setSelectedProvince(e.target.value)}
          >
            {provinces.map((province) => (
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
          <label className="filter-label">Select School</label>
          <select 
            className="filter-select"
            value={selectedSchool}
            onChange={(e) => setSelectedSchool(e.target.value)}
          >
            {schools.map((school) => (
              <option key={school} value={school}>{school}</option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Search Program</label>
          <div className="search-input-wrapper">
            <FiSearch className="search-icon" size={18} />
            <input 
              type="text"
              className="search-input"
              placeholder="Search programs..."
              value={searchProgram}
              onChange={(e) => setSearchProgram(e.target.value)}
            />
          </div>
        </div>

        <button className="add-program-btn">
          <FiPlusCircle size={20} />
          Add Program
        </button>
      </div>

      <div className="programs-content">
        {filteredPrograms.length === 0 ? (
          <div className="empty-state">
            <FiAlertCircle size={48} className="empty-icon" />
            <p className="empty-state-text">No programs found.</p>
            <p className="empty-state-subtext">Import an Excel file or add a program manually to get started.</p>
          </div>
        ) : (
          <div className="schools-programs-list">
            {(() => {
              // Group programs by school
              const schoolsMap = new Map<string, Program[]>();
              filteredPrograms.forEach(program => {
                const schoolKey = program.schoolName;
                if (!schoolsMap.has(schoolKey)) {
                  schoolsMap.set(schoolKey, []);
                }
                schoolsMap.get(schoolKey)!.push(program);
              });

              return Array.from(schoolsMap.entries()).map(([schoolName, schoolPrograms]) => {
                const firstProgram = schoolPrograms[0];
                const isExpanded = expandedSchools.has(schoolName);
                return (
                  <div key={schoolName} className="school-section">
                    <div className="school-header" onClick={() => toggleSchool(schoolName)}>
                      <div className="school-info-left">
                        <h3 className="school-name">{schoolName}</h3>
                        <p className="school-type">{firstProgram.institutionType}</p>
                        <p className="school-province">{firstProgram.province}</p>
                      </div>
                      <div className="school-info-right">
                        <span className="programs-available">{schoolPrograms.length} programs available</span>
                        <button className={`toggle-arrow ${isExpanded ? 'expanded' : ''}`}>▼</button>
                      </div>
                    </div>
                    
                    {isExpanded && (
                      <div className="programs-list">
                        {schoolPrograms.map((program) => (
                          <div key={program.id} className="program-item">
                            <div className="program-info">
                              <h4 className="program-name">{program.programName}</h4>
                              {program.status === 'Modified' && (
                                <p className="program-status-text">Modified</p>
                              )}
                            </div>
                            <button className="edit-btn" title="Edit Program">
                              <BiEdit size={18} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              });
            })()}
          </div>
        )}
      </div>
    </div>
  );
};

export default Programs;
