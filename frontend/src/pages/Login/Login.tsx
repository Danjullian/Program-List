import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiLock } from 'react-icons/fi';
import './Login.css';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Simple validation (replace with real authentication later)
    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }

    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      // For demo: accept any non-empty credentials
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', username);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <div className="login-logo-badge">MIMAROPA</div>
          <h1 className="login-title">EduAdmin System</h1>
          <p className="login-subtitle">Regional Program Management</p>
        </div>

        <div className="login-card">
          <h2 className="login-card-title">Admin Login</h2>
          <p className="login-card-subtitle">Enter your credentials to access the system</p>

          <form onSubmit={handleLogin} className="login-form">
            {error && (
              <div className="login-error">
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Username</label>
              <div className="input-wrapper">
                <FiUser className="input-icon" size={18} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="input-wrapper">
                <FiLock className="input-icon" size={18} />
                <input
                  type="password"
                  className="form-input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <div className="login-footer">
            <div className="login-links">
              <a href="/forgot-password" className="login-link">
                Forgot password?
              </a>
            </div>
            <p className="login-footer-text">
              or <a href="/signup" className="signup-link">sign up for an account</a>
            </p>
          </div>
        </div>

        <div className="login-bottom">
          <p>© 2025 MIMAROPA EduAdmin. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
