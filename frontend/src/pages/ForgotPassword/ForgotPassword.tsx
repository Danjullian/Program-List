import React, { useState } from 'react';
import { FiMail, FiArrowLeft, FiCheck } from 'react-icons/fi';
import './ForgotPassword.css';

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate password reset email
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-container">
        <div className="forgot-password-header">
          <div className="forgot-password-logo-badge">MIMAROPA</div>
          <h1 className="forgot-password-title">Forgot Password</h1>
          <p className="forgot-password-subtitle">
            Enter your email to reset your password
          </p>
        </div>

        <div className="forgot-password-card">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="forgot-password-form">
              {error && (
                <div className="forgot-password-error">
                  {error}
                </div>
              )}

              <div className="form-group">
                <label className="form-label">Email address</label>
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

              <button 
                type="submit" 
                className="reset-button"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <div className="spinner"></div>
                    Sending...
                  </>
                ) : (
                  'Reset Password'
                )}
              </button>

              <a href="/" className="back-to-login">
                <FiArrowLeft size={16} />
                Back to login
              </a>
            </form>
          ) : (
            <div className="success-message">
              <div className="success-icon">
                <FiCheck size={32} />
              </div>
              <h3 className="success-title">Check your email</h3>
              <p className="success-text">
                We've sent password reset instructions to <strong>{email}</strong>
              </p>
              <p className="success-subtext">
                Didn't receive the email? Check your spam folder or try again.
              </p>
              <a href="/" className="back-to-login-btn">
                Back to login
              </a>
            </div>
          )}
        </div>

        <div className="forgot-password-bottom">
          <p>© 2025 MIMAROPA EduAdmin. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
