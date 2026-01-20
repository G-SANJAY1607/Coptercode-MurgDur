import React from 'react';
import { Link } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';
import theme from '../../styles/theme';

export const Sidebar = () => {
  const sidebarOpen = useUIStore((state) => state.sidebarOpen);
  const toggleSidebar = useUIStore((state) => state.toggleSidebar);

  const sidebarStyle = {
    position: 'fixed',
    left: 0,
    top: '0',
    height: '100vh',
    width: '280px',
    background: theme.colors.navy,
    transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: theme.transition.slow,
    zIndex: 997,
    overflow: 'auto',
  };

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: sidebarOpen ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0)',
    display: sidebarOpen ? 'block' : 'none',
    zIndex: 996,
    transition: theme.transition.slow,
  };

  const contentStyle = {
    padding: theme.spacing.xl,
    paddingTop: theme.spacing.xl,
  };

  const sectionStyle = {
    marginBottom: theme.spacing.xl,
  };

  const titleStyle = {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.gold,
    marginBottom: theme.spacing.md,
    textTransform: 'uppercase',
    letterSpacing: '1px',
  };

  const linkStyle = {
    display: 'block',
    color: theme.colors.gray[200],
    textDecoration: 'none',
    padding: `${theme.spacing.sm} 0`,
    transition: theme.transition.fast,
    cursor: 'pointer',
  };

  const categories = [
    'Handbags',
    'Wallets',
    'Clothing',
    'Shoes',
    'Perfumes',
    'Belts',
    'Jeans',
  ];

  const priceRanges = [
    { label: 'Under $500', value: [0, 500] },
    { label: '$500 - $1000', value: [500, 1000] },
    { label: '$1000 - $2000', value: [1000, 2000] },
    { label: 'Over $2000', value: [2000, 10000] },
  ];

  return (
    <>
      <div style={overlayStyle} onClick={toggleSidebar} />
      <aside style={sidebarStyle}>
        <div style={contentStyle}>
          {/* Categories */}
          <div style={sectionStyle}>
            <h3 style={titleStyle}>Categories</h3>
            {categories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${category.toLowerCase()}`}
                style={linkStyle}
                onMouseEnter={(e) => {
                  e.target.style.color = theme.colors.gold;
                  e.target.style.paddingLeft = theme.spacing.md;
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = theme.colors.gray[200];
                  e.target.style.paddingLeft = '0';
                }}
                onClick={toggleSidebar}
              >
                {category}
              </Link>
            ))}
          </div>

          {/* Price Range */}
          <div style={sectionStyle}>
            <h3 style={titleStyle}>Price Range</h3>
            {priceRanges.map((range) => (
              <Link
                key={range.label}
                to={`/products?minPrice=${range.value[0]}&maxPrice=${range.value[1]}`}
                style={linkStyle}
                onMouseEnter={(e) => {
                  e.target.style.color = theme.colors.gold;
                  e.target.style.paddingLeft = theme.spacing.md;
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = theme.colors.gray[200];
                  e.target.style.paddingLeft = '0';
                }}
                onClick={toggleSidebar}
              >
                {range.label}
              </Link>
            ))}
          </div>

          {/* Other Links */}
          <div style={sectionStyle}>
            <h3 style={titleStyle}>About</h3>
            <Link
              to="/about"
              style={linkStyle}
              onMouseEnter={(e) => {
                e.target.style.color = theme.colors.gold;
                e.target.style.paddingLeft = theme.spacing.md;
              }}
              onMouseLeave={(e) => {
                e.target.style.color = theme.colors.gray[200];
                e.target.style.paddingLeft = '0';
              }}
              onClick={toggleSidebar}
            >
              About Murgdur
            </Link>
            <Link
              to="/#contact"
              style={linkStyle}
              onMouseEnter={(e) => {
                e.target.style.color = theme.colors.gold;
                e.target.style.paddingLeft = theme.spacing.md;
              }}
              onMouseLeave={(e) => {
                e.target.style.color = theme.colors.gray[200];
                e.target.style.paddingLeft = '0';
              }}
              onClick={toggleSidebar}
            >
              Contact
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
