import React, { useState, useEffect } from 'react';
import theme from '../../styles/theme';

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  closeOnBackdropClick = true,
}) => {
  const [isVisible, setIsVisible] = useState(isOpen);

  useEffect(() => {
    setIsVisible(isOpen);
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOpen]);

  if (!isVisible) return null;

  const sizes = {
    sm: { maxWidth: '400px' },
    md: { maxWidth: '600px' },
    lg: { maxWidth: '900px' },
    xl: { maxWidth: '1200px' },
  };

  const backdropStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    animation: 'fadeIn 200ms ease-in-out',
  };

  const modalStyle = {
    background: 'white',
    borderRadius: theme.radius.xl,
    boxShadow: `0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 8px 20px -5px rgba(212, 175, 55, 0.15)`,
    padding: theme.spacing.xl,
    ...sizes[size],
    maxHeight: '90vh',
    overflow: 'auto',
    animation: 'slideUp 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    position: 'relative',
    border: `1px solid rgba(212, 175, 55, 0.2)`,
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
  };

  const titleStyle = {
    margin: 0,
    color: theme.colors.navy,
    fontFamily: theme.fontFamily.heading,
    fontSize: theme.fontSize['2xl'],
    fontWeight: 300,
    letterSpacing: '-0.5px',
  };

  const closeButtonStyle = {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: theme.colors.gray[400],
    transition: theme.transition.base,
    padding: '8px 12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: theme.spacing.md,
  };

  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div style={backdropStyle} onClick={handleBackdropClick}>
      <div
        style={modalStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = `0 25px 50px -12px rgba(15, 23, 42, 0.3), 0 12px 24px -8px rgba(212, 175, 55, 0.2)`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = `0 25px 50px -12px rgba(15, 23, 42, 0.25), 0 8px 20px -5px rgba(212, 175, 55, 0.15)`;
        }}
      >
        {title && (
          <div style={headerStyle}>
            <h2 style={titleStyle}>{title}</h2>
            <button
              style={closeButtonStyle}
              onClick={onClose}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = theme.colors.gold;
                e.currentTarget.style.backgroundColor = 'rgba(212, 175, 55, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = theme.colors.gray[400];
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              ×
            </button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
};

export default Modal;
