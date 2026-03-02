import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { setAuthToken } from "../api";
import "./AdminLoginNew.css";

const AdminLoginNew = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    console.log('Login attempt with:', formData);

    try {
      console.log('Making API call to /login...');
      const res = await api.post("/login", formData);
      console.log('API response:', res.data);
      
      const { token, user } = res.data;
      
      console.log('Storing token:', token);
      localStorage.setItem("token", token);
      setAuthToken(token);
      
      console.log('Calling onLogin with user:', user);
      onLogin(user);
      
      console.log('Login successful! Showing success message...');
      setSuccess(true);
      
      // Redirect to dashboard after showing success
      setTimeout(() => {
        console.log('Redirecting to dashboard...');
        navigate('/admin/dashboard');
      }, 1500);
      
    } catch (err) {
      console.error('Login error:', err);
      console.error('Error response:', err.response?.data);
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="admin-login-new">
      {/* Left Panel - Branding */}
      <div className="login-left-panel">
        <div className="brand-content">
          <div className="brand-logo">
            <span className="mosque-icon">🕌</span>
            <h1>Islamic Store</h1>
            <p>Admin Portal</p>
          </div>
          <div className="brand-features">
            <div className="feature-item">
              <span className="feature-icon">📊</span>
              <div>
                <h3>Analytics Dashboard</h3>
                <p>Real-time insights and reports</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">📦</span>
              <div>
                <h3>Product Management</h3>
                <p>Easy inventory control</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-icon">👥</span>
              <div>
                <h3>Customer Management</h3>
                <p>Comprehensive user tools</p>
              </div>
            </div>
          </div>
          <div className="brand-footer">
            <p>© 2024 Islamic Store. All rights reserved.</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="login-right-panel">
        <div className="login-form-container">
          <div className="login-header">
            <h2>Welcome Back</h2>
            <p>Sign in to manage your Islamic store</p>
          </div>

          {error && (
            <div className="error-alert">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="success-alert">
              <span className="success-icon">✅</span>
              <span>Login successful! Redirecting to dashboard...</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="input-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-wrapper">
                <span className="input-icon">📧</span>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="admin@islamic.com"
                  required
                  className="form-input"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="form-input"
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="password-toggle"
                >
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </button>
              </div>
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input type="checkbox" name="remember" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password">Forgot password?</a>
            </div>

            <button 
              type="submit" 
              className="login-submit-btn"
              disabled={loading}
            >
              {loading ? (
                <span className="btn-content">
                  <span className="btn-spinner"></span>
                  Signing in...
                </span>
              ) : (
                <span className="btn-content">
                  Sign In
                  <span className="btn-arrow">→</span>
                </span>
              )}
            </button>
          </form>

          <div className="login-footer">
            <div className="demo-credentials">
              <p>Demo Credentials:</p>
              <div className="demo-info">
                <span><strong>Email:</strong> admin@islamic.com</span>
                <span><strong>Password:</strong> password</span>
              </div>
            </div>
            <Link to="/" className="back-to-store">
              <span className="arrow">←</span>
              Back to Store
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginNew;
