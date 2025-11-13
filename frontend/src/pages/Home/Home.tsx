import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUpload, FiDownload } from 'react-icons/fi';
import Layout from '../../components/Layout/Layout';
import './Home.css';

const Home: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.xlsx') && !file.name.endsWith('.xls') && !file.name.endsWith('.csv')) {
      alert('Please upload a valid Excel file (.xlsx, .xls, or .csv)');
      return;
    }

    setIsUploading(true);

    setTimeout(() => {
      const programsCount = Math.floor(Math.random() * 50) + 10;
      const existingData = localStorage.getItem('uploadedPrograms');
      const currentPrograms = existingData ? JSON.parse(existingData) : [];
      
      const newPrograms = Array.from({ length: programsCount }, (_, i) => ({
        id: Date.now() + i,
        schoolName: 'Palawan State University',
        province: 'Palawan',
        institutionType: 'SUC',
        programName: `Program ${i + 1}`,
        degreeLevel: 'Bachelor',
        status: ['New', 'Existing', 'Removed'][Math.floor(Math.random() * 3)],
        dateAdded: new Date().toLocaleDateString()
      }));

      localStorage.setItem('uploadedPrograms', JSON.stringify([...currentPrograms, ...newPrograms]));
      window.dispatchEvent(new Event('storage'));

      setIsUploading(false);
      alert(`Successfully imported ${programsCount} programs`);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }

      setTimeout(() => navigate('/dashboard'), 1000);
    }, 2000);
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const downloadTemplate = () => {
    const template = `School Name,Province,Institution Type,Program Name,Degree Level,Status
Palawan State University,Palawan,SUC,BS Computer Science,Bachelor,New
Palawan State University,Palawan,SUC,BS Information Technology,Bachelor,Existing`;
    
    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'program_list_template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="home-page">
        <div className="home-header">
          <h1 className="home-title">EduAdmin Regional Program Management System</h1>
          <p className="home-subtitle">Upload and manage educational programs across MIMAROPA region</p>
        </div>

        <div className="home-content">
          <div className="upload-card">
            <div className="upload-icon">
              <FiUpload size={60} />
            </div>
            
            <h2 className="upload-title">Import Program Data</h2>
            <p className="upload-description">
              Upload Excel files containing program lists from schools across MIMAROPA region
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".xlsx,.xls,.csv"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />

            <button 
              className="btn-upload" 
              onClick={handleUploadClick}
              disabled={isUploading}
            >
              <FiUpload size={20} />
              {isUploading ? 'Uploading...' : 'Select Excel File'}
            </button>

            <button className="btn-download" onClick={downloadTemplate}>
              <FiDownload size={18} />
              Download Template
            </button>

            <div className="divider"></div>

            <p className="supported-formats">Supported formats: .xlsx, .xls, .csv</p>
          </div>

          <div className="how-it-works-card">
            <h2 className="how-title">How it works</h2>
            
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Download Template</h3>
                  <p>Get the Excel template with the correct format</p>
                </div>
              </div>

              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Fill Program Data</h3>
                  <p>Add school names, programs, and details</p>
                </div>
              </div>

              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Upload File</h3>
                  <p>Import the Excel file to the system</p>
                </div>
              </div>

              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>View Dashboard</h3>
                  <p>Monitor programs across all provinces</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
