import { useState } from "react";
import { Link } from "react-router-dom";
import api, { setAuthToken } from "../api";
import "./AdminLogin.css";

const AdminLogin = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
    setLoading(true);

    try {
      const res = await api.post("/login", formData);
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      setAuthToken(token);
      onLogin(user);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        <div className="admin-login-card">
          {/* Header */}
          <div className="admin-login-header">
            <div className="admin-logo">
              <span className="logo-icon">🕌</span>
              <h1>Islamic Store</h1>
              <span className="admin-badge">Admin Portal</span>
            </div>
          </div>

          {/* Login Form */}
          <div className="admin-login-body">
            <h2>Welcome Back!</h2>
            <p className="login-subtitle">Sign in to manage your Islamic store</p>
            
            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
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

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  className="form-input"
                />
              </div>

              <button 
                type="submit" 
                className="login-button"
                disabled={loading}
              >
                {loading ? (
                  <span className="loading-spinner">
                    <span className="spinner"></span>
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="login-footer">
              <p>
                <Link to="/" className="back-to-store">
                  ← Back to Store
                </Link>
              </p>
              <div className="demo-info">
                <small>Demo: admin@islamic.com / password</small>
              </div>
            </div>
          </div>
        </div>

        {/* Background Elements */}
        <div className="background-pattern">
          <div className="pattern-overlay"></div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;