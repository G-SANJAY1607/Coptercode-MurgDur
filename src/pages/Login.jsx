import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from '../components/common';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import theme from '../styles/theme';

export const Login = () => {
  const navigate = useNavigate();
  const { login, clearError, error } = useAuthStore();
  const showToast = useUIStore((state) => state.showToast);
  const [formData, setFormData] = useState({
    email: 'customer@murgdur.com',
    password: 'password123',
  });
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    clearError();
    try {
      await login(formData.email, formData.password);
      showToast('Login successful!', 'success');
      navigate('/profile');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: `linear-gradient(135deg, ${theme.colors.navy} 0%, ${theme.colors.navy} 100%)`,
    padding: theme.spacing.lg,
  };

  const cardStyle = {
    maxWidth: '500px',
    width: '100%',
    background: 'white',
    borderRadius: theme.radius.lg,
    padding: theme.spacing.xl,
    boxShadow: theme.shadow['2xl'],
  };

  const titleStyle = {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  };

  const subtitleStyle = {
    color: theme.colors.gray[600],
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  };

  const logoStyle = {
    fontSize: '36px',
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.gold,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
    fontFamily: theme.typography.fontFamily.heading,
  };

  const demoStyle = {
    background: theme.colors.gray[50],
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.lg,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.gray[600],
  };

  const linkStyle = {
    color: theme.colors.primary,
    textDecoration: 'none',
    cursor: 'pointer',
    fontWeight: theme.typography.fontWeight.semibold,
  };

  return (
    <div style={containerStyle}>
      <Card style={cardStyle} variant="elevated">
        <div style={logoStyle}>MURGDUR</div>
        <h1 style={titleStyle}>Welcome Back</h1>
        <p style={subtitleStyle}>Sign in to access your account</p>

        <div style={demoStyle}>
          <strong>Demo Credentials:</strong>
          <br />
          Email: customer@murgdur.com
          <br />
          Password: password123
        </div>

        <form onSubmit={handleSubmit}>
          {error && (
            <div style={{
              background: theme.colors.error,
              color: 'white',
              padding: theme.spacing.md,
              borderRadius: theme.radius.md,
              marginBottom: theme.spacing.lg,
              fontSize: theme.typography.fontSize.sm,
            }}>
              {error}
            </div>
          )}

          <Input
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          <Button
            fullWidth
            size="lg"
            type="submit"
            disabled={loading}
            style={{ marginTop: theme.spacing.lg }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>

          <div style={{ textAlign: 'center', marginTop: theme.spacing.lg }}>
            <p style={{ color: theme.colors.gray[600] }}>
              Don't have an account?{' '}
              <span
                style={linkStyle}
                onClick={() => navigate('/register')}
              >
                Create one
              </span>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Login;
