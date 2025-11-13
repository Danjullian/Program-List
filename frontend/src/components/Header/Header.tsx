import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMapPin, FiSettings, FiLogOut, FiUser } from 'react-icons/fi';
import './Header.css';

const Header: React.FC = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [username, setUsername] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUsername = localStorage.getItem('username') || 'John Doe';
    setUsername(storedUsername);
    setUserEmail('jd123123@gmail.com');
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };

    if (showDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropdown]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    navigate('/');
  };

  const getInitials = (name: string) => {
    const names = name.split(' ');
    if (names.length >= 2) {
      return (names[0][0] + names[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-container">
          <div className="logo-text">
            <h1 className="logo-title">MIMAROPA EduAdmin</h1>
            <p className="logo-subtitle">Regional Program Management System</p>
          </div>
        </div>
      </div>
      <div className="header-right">
        <div className="region-badge">
          <FiMapPin size={16} />
          <span>MIMAROPA Region</span>
        </div>
        
        <div className="profile-menu" ref={dropdownRef}>
          <button 
            className="avatar-button" 
            onClick={() => setShowDropdown(!showDropdown)}
            aria-label="User menu"
          >
            <span className="avatar-initials">{getInitials(username)}</span>
          </button>

          {showDropdown && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-header">
                <div className="dropdown-avatar">
                  <span>{getInitials(username)}</span>
                </div>
                <div className="dropdown-user-info">
                  <div className="dropdown-username">{username}</div>
                  <div className="dropdown-email">{userEmail}</div>
                  <div className="dropdown-provider">via Google</div>
                </div>
              </div>
              
              <div className="profile-dropdown-divider"></div>
              
              <button className="profile-dropdown-item" onClick={() => navigate('/profile')}>
                <FiUser size={16} />
                <span>Profile</span>
              </button>
              
              <button className="profile-dropdown-item" onClick={() => navigate('/settings')}>
                <FiSettings size={16} />
                <span>Settings</span>
              </button>
              
              <div className="profile-dropdown-divider"></div>
              
              <button className="profile-dropdown-item logout-item" onClick={handleLogout}>
                <FiLogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;