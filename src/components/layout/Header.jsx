import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useCartStore } from '../../store/cartStore';
import { useAuthStore } from '../../store/authStore';
import theme from '../../styles/theme';

export const Header = () => {
  const toggleCart = useUIStore((state) => state.toggleCart);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const cartCount = useCartStore((state) => state.itemCount);
  const user = useAuthStore((state) => state.user);
  const [searchOpen, setSearchOpen] = useState(false);

  const headerStyle = {
    background: '#000000',
    color: 'white',
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: `0 4px 12px rgba(0, 0, 0, 0.15)`,
    position: 'sticky',
    top: 0,
    zIndex: 100,
    borderBottom: `1px solid rgba(212, 175, 55, 0.2)`,
  };

  const logoContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '8px 12px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    background: 'rgba(212, 175, 55, 0.12)',
    border: '1px solid rgba(212, 175, 55, 0.3)',
  };

  const logoImageStyle = {
    height: '50px',
    width: 'auto',
    textDecoration: 'none',
    transition: theme.transition.base,
    filter: 'brightness(1.2) drop-shadow(0 0 10px rgba(212, 175, 55, 0.5))',
  };

  const navStyle = {
    display: 'flex',
    gap: theme.spacing.lg,
    alignItems: 'center',
  };

  const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    transition: theme.transition.base,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    fontSize: theme.fontSize.sm,
    fontFamily: theme.fontFamily.body,
    letterSpacing: '0.3px',
    fontWeight: 500,
    position: 'relative',
  };

  const cartBadgeStyle = {
    position: 'relative',
  };

  const badgeStyle = {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: theme.colors.gold,
    color: theme.colors.navy,
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: theme.fontSize.xs,
    fontWeight: 700,
  };

  return (
    <header style={headerStyle}>
      <Link
        to="/"
        style={{ textDecoration: 'none' }}
        onMouseEnter={(e) => {
          const container = e.currentTarget;
          container.style.background = 'rgba(212, 175, 55, 0.15)';
          container.style.border = '1px solid rgba(212, 175, 55, 0.4)';
          container.style.boxShadow = '0 4px 12px rgba(212, 175, 55, 0.2)';
          container.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          const container = e.currentTarget;
          container.style.background = 'rgba(212, 175, 55, 0.08)';
          container.style.border = '1px solid rgba(212, 175, 55, 0.2)';
          container.style.boxShadow = 'none';
          container.style.transform = 'translateY(0)';
        }}
      >
        <div style={logoContainerStyle}>
          <img
            src="/logo.jpeg"
            alt="MURGDUR Logo"
            style={logoImageStyle}
          />
        </div>
      </Link>

      <nav style={navStyle} role="navigation" aria-label="Main navigation">
        <div style={{ ...linkStyle, display: { xs: 'flex', md: 'none' } }}>
          <button
            style={linkStyle}
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Open search"
          >
            <Search size={20} aria-hidden="true" />
          </button>
        </div>

        <Link
          to="/products"
          style={linkStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = theme.colors.gold;
            e.currentTarget.style.borderBottom = `2px solid ${theme.colors.gold}`;
            e.currentTarget.style.paddingBottom = '4px';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.borderBottom = 'none';
            e.currentTarget.style.paddingBottom = '0';
          }}
        >
          Products
        </Link>

        <Link
          to="/search"
          style={linkStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = theme.colors.gold;
            e.currentTarget.style.borderBottom = `2px solid ${theme.colors.gold}`;
            e.currentTarget.style.paddingBottom = '4px';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.borderBottom = 'none';
            e.currentTarget.style.paddingBottom = '0';
          }}
        >
          Search
        </Link>

        <Link
          to={user ? '/profile' : '/login'}
          style={linkStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = theme.colors.gold;
            e.currentTarget.style.borderBottom = `2px solid ${theme.colors.gold}`;
            e.currentTarget.style.paddingBottom = '4px';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.borderBottom = 'none';
            e.currentTarget.style.paddingBottom = '0';
          }}
        >
          {user ? user.firstName : 'Account'}
        </Link>

        <button
          style={{ ...linkStyle, position: 'relative' }}
          onClick={toggleCart}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = theme.colors.gold;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = 'white';
          }}
          aria-label="Open cart"
        >
          <div style={cartBadgeStyle}>
            <ShoppingCart size={20} aria-hidden="true" />
            {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
          </div>
        </button>

        <button
          style={linkStyle}
          onClick={toggleSidebar}
          onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'white')}
          aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
        >
          {sidebarOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
};

export default Header;
