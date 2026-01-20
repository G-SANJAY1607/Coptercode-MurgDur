import React from 'react';
import { Link } from 'react-router-dom';
import { useUIStore } from '../../store/uiStore';
import theme from '../../styles/theme';

export const Footer = () => {
  const year = new Date().getFullYear();

  const footerStyle = {
    background: '#F5F5F5',
    color: '#1a1a1a',
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    marginTop: theme.spacing['2xl'],
    borderTop: `1px solid #E0E0E0`,
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
    borderBottom: `1px solid #E0E0E0`,
  };

  const sectionStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  };

  const titleStyle = {
    fontSize: theme.fontSize.sm,
    fontWeight: 700,
    color: '#1a1a1a',
    marginBottom: theme.spacing.md,
    fontFamily: theme.fontFamily.body,
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
  };

  const linkStyle = {
    color: '#1a1a1a',
    textDecoration: 'none',
    transition: theme.transition.base,
    cursor: 'pointer',
    fontFamily: theme.fontFamily.body,
    fontSize: theme.fontSize.xs,
    letterSpacing: '0.3px',
    fontWeight: 400,
    lineHeight: '1.8',
  };

  const contactStyle = {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.md,
    color: '#1a1a1a',
    fontFamily: theme.fontFamily.body,
    fontSize: theme.fontSize.xs,
  };

  const bottomStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  };

  const countryStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    color: '#1a1a1a',
    fontFamily: theme.fontFamily.body,
    fontSize: theme.fontSize.xs,
    cursor: 'pointer',
    transition: theme.transition.base,
  };

  const footerBottomLinksStyle = {
    display: 'flex',
    gap: theme.spacing.lg,
    flexWrap: 'wrap',
  };

  const infoTextStyle = {
    color: '#666',
    fontFamily: theme.fontFamily.body,
    fontSize: theme.fontSize.xs,
    lineHeight: '1.6',
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        {/* Help */}
        <div style={sectionStyle}>
          <h5 style={titleStyle}>Help</h5>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Contact Us
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            FAQ
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Product Care
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Stores
          </Link>
        </div>

        {/* Services */}
        <div style={sectionStyle}>
          <h5 style={titleStyle}>Services</h5>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Repairs
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Personalisation
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Art of Gifting
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Download our Apps
          </Link>
        </div>

        {/* About Murgdur */}
        <div style={sectionStyle}>
          <h5 style={titleStyle}>About Murgdur</h5>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Fashion Shows
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Arts & Culture
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Latest News
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Careers
          </Link>
        </div>

        {/* Connect */}
        <div style={sectionStyle}>
          <h5 style={titleStyle}>Connect</h5>
          <p style={{ ...infoTextStyle, marginBottom: theme.spacing.md }}>
            Sign up for Murgdur emails and receive the latest news from the Maison, including exclusive online pre-launches and new collections.
          </p>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Follow Us
          </Link>
        </div>
      </div>

      <div style={bottomStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.lg }}>
          <div
            style={countryStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            🇮🇳 India
          </div>
        </div>

        <div style={footerBottomLinksStyle}>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Sitemap
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Legal & Privacy
          </Link>
          <Link
            to="#"
            style={linkStyle}
            onMouseEnter={(e) => (e.currentTarget.style.color = theme.colors.gold)}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#1a1a1a')}
          >
            Cookies
          </Link>
        </div>
      </div>

      <div style={{ textAlign: 'center', paddingTop: theme.spacing.lg, borderTop: '1px solid #E0E0E0', marginTop: theme.spacing.lg }}>
        <p style={{ ...infoTextStyle, fontSize: theme.fontSize.xs }}>
          © {year} MURGDUR. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
