import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card, Tabs } from '../components/common';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import theme from '../styles/theme';
import { User, LogOut, Settings } from 'lucide-react';

export const UserProfile = () => {
  const navigate = useNavigate();
  const { user, logout, updateProfile } = useAuthStore();
  const showToast = useUIStore((state) => state.showToast);
  const [activeTab, setActiveTab] = useState('profile');
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });

  if (!user) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: theme.spacing.xl, textAlign: 'center' }}>
        <h2 style={{ color: theme.colors.navy, marginBottom: theme.spacing.lg }}>You are not logged in</h2>
        <Button onClick={() => navigate('/login')}>Go to Login</Button>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(formData);
      setEditMode(false);
      showToast('Profile updated successfully!', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleLogout = () => {
    logout();
    showToast('Logged out successfully!', 'success');
    navigate('/');
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
  };

  const titleStyle = {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.xl,
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: theme.spacing.xl,
  };

  const sidebarStyle = {
    background: 'white',
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    boxShadow: theme.shadow.md,
    height: 'fit-content',
  };

  const profileCardStyle = {
    textAlign: 'center',
    paddingBottom: theme.spacing.lg,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
    marginBottom: theme.spacing.lg,
  };

  const avatarStyle = {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: theme.colors.gold,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto',
    marginBottom: theme.spacing.md,
    color: theme.colors.navy,
    fontSize: '32px',
  };

  const nameStyle = {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
  };

  const emailStyle = {
    color: theme.colors.gray[600],
    fontSize: theme.typography.fontSize.sm,
  };

  const menuItemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    borderRadius: theme.radius.md,
    cursor: 'pointer',
    transition: theme.transition.fast,
    border: 'none',
    background: 'none',
    width: '100%',
    textAlign: 'left',
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.gray[700],
  };

  const contentStyle = {
    background: 'white',
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    boxShadow: theme.shadow.md,
  };

  const sectionTitleStyle = {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.lg,
  };

  const gridTwoColStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing.md,
  };

  const orderStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    background: theme.colors.gray[50],
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.md,
  };

  const orderNumberStyle = {
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.navy,
  };

  const orderStatusStyle = {
    color: theme.colors.success,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.semibold,
  };

  const tabs = [
    {
      id: 'profile',
      label: 'Profile Information',
      content: (
        <div>
          {!editMode ? (
            <>
              <div style={gridTwoColStyle}>
                <div>
                  <label style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>First Name</label>
                  <p style={{ color: theme.colors.navy, fontWeight: theme.typography.fontWeight.semibold, marginTop: theme.spacing.sm }}>
                    {user.firstName}
                  </p>
                </div>
                <div>
                  <label style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>Last Name</label>
                  <p style={{ color: theme.colors.navy, fontWeight: theme.typography.fontWeight.semibold, marginTop: theme.spacing.sm }}>
                    {user.lastName}
                  </p>
                </div>
              </div>
              <div style={{ marginTop: theme.spacing.lg }}>
                <label style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>Email</label>
                <p style={{ color: theme.colors.navy, fontWeight: theme.typography.fontWeight.semibold, marginTop: theme.spacing.sm }}>
                  {user.email}
                </p>
              </div>
              <div style={{ marginTop: theme.spacing.lg }}>
                <label style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>Phone</label>
                <p style={{ color: theme.colors.navy, fontWeight: theme.typography.fontWeight.semibold, marginTop: theme.spacing.sm }}>
                  {user.phone}
                </p>
              </div>
              <div style={{ marginTop: theme.spacing.lg }}>
                <label style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>Address</label>
                <p style={{ color: theme.colors.navy, fontWeight: theme.typography.fontWeight.semibold, marginTop: theme.spacing.sm }}>
                  {user.address}
                </p>
              </div>
              <Button onClick={() => setEditMode(true)} style={{ marginTop: theme.spacing.lg }}>
                Edit Profile
              </Button>
            </>
          ) : (
            <form onSubmit={handleSaveProfile}>
              <div style={gridTwoColStyle}>
                <Input
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
                <Input
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
              />
              <Input
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
              />
              <Input
                label="Address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
              />
              <div style={{ display: 'flex', gap: theme.spacing.md, marginTop: theme.spacing.lg }}>
                <Button type="submit">Save Changes</Button>
                <Button variant="secondary" onClick={() => setEditMode(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          )}
        </div>
      ),
    },
    {
      id: 'orders',
      label: 'Order History',
      content: (
        <div>
          <div style={orderStyle}>
            <div>
              <div style={orderNumberStyle}>Order #MUR-001245</div>
              <div style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>
                January 10, 2026
              </div>
            </div>
            <div style={orderStatusStyle}>Delivered</div>
          </div>
          <div style={orderStyle}>
            <div>
              <div style={orderNumberStyle}>Order #MUR-001156</div>
              <div style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>
                December 28, 2025
              </div>
            </div>
            <div style={orderStatusStyle}>Delivered</div>
          </div>
          <div style={orderStyle}>
            <div>
              <div style={orderNumberStyle}>Order #MUR-001089</div>
              <div style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>
                December 15, 2025
              </div>
            </div>
            <div style={orderStatusStyle}>Delivered</div>
          </div>
        </div>
      ),
    },
    {
      id: 'preferences',
      label: 'Preferences',
      content: (
        <div>
          <div style={{ marginBottom: theme.spacing.lg }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ color: theme.colors.navy, marginBottom: theme.spacing.sm }}>Newsletter</h4>
                <p style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>
                  Receive updates about new products and special offers
                </p>
              </div>
              <input type="checkbox" defaultChecked style={{ width: '24px', height: '24px', cursor: 'pointer' }} />
            </div>
          </div>
          <div style={{ marginBottom: theme.spacing.lg }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ color: theme.colors.navy, marginBottom: theme.spacing.sm }}>SMS Notifications</h4>
                <p style={{ color: theme.colors.gray[600], fontSize: theme.typography.fontSize.sm }}>
                  Get order updates via SMS
                </p>
              </div>
              <input type="checkbox" style={{ width: '24px', height: '24px', cursor: 'pointer' }} />
            </div>
          </div>
          <Button fullWidth variant="danger">
            Delete Account
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>My Account</h1>

      <div style={gridStyle}>
        {/* Sidebar */}
        <div style={sidebarStyle}>
          <div style={profileCardStyle}>
            <div style={avatarStyle}>{user.firstName.charAt(0)}</div>
            <div style={nameStyle}>
              {user.firstName} {user.lastName}
            </div>
            <div style={emailStyle}>{user.email}</div>
          </div>

          <button
            style={menuItemStyle}
            onClick={() => setActiveTab('profile')}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.colors.gray[50];
              e.currentTarget.style.color = theme.colors.navy;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = theme.colors.gray[700];
            }}
          >
            <User size={20} />
            <span>Profile</span>
          </button>

          <button
            style={menuItemStyle}
            onClick={() => setActiveTab('orders')}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.colors.gray[50];
              e.currentTarget.style.color = theme.colors.navy;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = theme.colors.gray[700];
            }}
          >
            <User size={20} />
            <span>Order History</span>
          </button>

          <button
            style={menuItemStyle}
            onClick={() => setActiveTab('preferences')}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.colors.gray[50];
              e.currentTarget.style.color = theme.colors.navy;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
              e.currentTarget.style.color = theme.colors.gray[700];
            }}
          >
            <Settings size={20} />
            <span>Preferences</span>
          </button>

          <button
            style={{ ...menuItemStyle, color: theme.colors.error, marginTop: theme.spacing.lg }}
            onClick={handleLogout}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = theme.colors.gray[50];
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'none';
            }}
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>

        {/* Content */}
        <div style={contentStyle}>
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
