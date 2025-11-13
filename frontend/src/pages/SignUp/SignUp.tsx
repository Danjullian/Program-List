import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock } from 'react-icons/fi';
import './SignUp.css';

const SignUp: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!acceptTerms) {
      setError('Please accept the terms and conditions');
      return;
    }

    setIsLoading(true);

    // Simulate sign up process
    setTimeout(() => {
      // Store user data (in real app, this would be API call)
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('username', name);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <div className="signup-header">
          <div className="signup-logo-badge">MIMAROPA</div>
        </div>

        <div className="signup-card">
          <h1 className="signup-title">Sign up</h1>
          <p className="signup-subtitle">
            or <a href="/" className="signin-link">sign in to your account</a>
          </p>

          <form onSubmit={handleSignUp} className="signup-form">
            {error && (
              <div className="signup-error">
                {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label">
                Name<span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <FiUser className="input-icon" size={18} />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Email address<span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <FiMail className="input-icon" size={18} />
                <input
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Password<span className="required">*</span>
              </label>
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

            <div className="form-group">
              <label className="form-label">
                Confirm Password<span className="required">*</span>
              </label>
              <div className="input-wrapper">
                <FiLock className="input-icon" size={18} />
                <input
                  type="password"
                  className="form-input"
                  placeholder="Confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  disabled={isLoading}
                />
                <span className="checkbox-text">
                  I accept the terms and conditions
                </span>
              </label>
            </div>

            <button 
              type="submit" 
              className="signup-button"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  Creating account...
                </>
              ) : (
                'Sign up'
              )}
            </button>
          </form>
        </div>

        <div className="signup-bottom">
          <p>© 2025 MIMAROPA EduAdmin. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
