import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from '../components/common';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import theme from '../styles/theme';

export const Register = () => {
  const navigate = useNavigate();
  const { register, clearError, error } = useAuthStore();
  const showToast = useUIStore((state) => state.showToast);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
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
    
    if (formData.password !== formData.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }

    setLoading(true);
    clearError();
    try {
      await register({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        address: formData.address,
      });
      showToast('Account created successfully!', 'success');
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

  const gridTwoColStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing.md,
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
        <h1 style={titleStyle}>Create Account</h1>
        <p style={subtitleStyle}>Join our exclusive luxury community</p>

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

          <div style={gridTwoColStyle}>
            <Input
              label="First Name"
              name="firstName"
              placeholder="First name"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
            <Input
              label="Last Name"
              name="lastName"
              placeholder="Last name"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
          </div>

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
            label="Phone Number"
            name="phone"
            placeholder="Phone number"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />

          <Input
            label="Address"
            name="address"
            placeholder="Your address"
            value={formData.address}
            onChange={handleInputChange}
            required
          />

          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Create a password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          <Input
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={formData.confirmPassword}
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
            {loading ? 'Creating account...' : 'Create Account'}
          </Button>

          <div style={{ textAlign: 'center', marginTop: theme.spacing.lg }}>
            <p style={{ color: theme.colors.gray[600] }}>
              Already have an account?{' '}
              <span
                style={linkStyle}
                onClick={() => navigate('/login')}
              >
                Sign in
              </span>
            </p>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default Register;
