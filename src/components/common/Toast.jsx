import React, { useEffect } from 'react';
import theme from '../../styles/theme';

export const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const typeColors = {
    success: {
      background: `linear-gradient(135deg, #10B981 0%, #059669 100%)`,
      icon: '✓',
      borderColor: 'rgba(16, 185, 129, 0.3)',
    },
    error: {
      background: `linear-gradient(135deg, #EF4444 0%, #DC2626 100%)`,
      icon: '✕',
      borderColor: 'rgba(239, 68, 68, 0.3)',
    },
    warning: {
      background: `linear-gradient(135deg, #F59E0B 0%, #D97706 100%)`,
      icon: '⚠',
      borderColor: 'rgba(245, 158, 11, 0.3)',
    },
    info: {
      background: `linear-gradient(135deg, ${theme.colors.gold} 0%, #C9A949 100%)`,
      icon: 'ℹ',
      borderColor: 'rgba(212, 175, 55, 0.3)',
    },
  };

  const typeStyle = typeColors[type] || typeColors.info;

  const toastStyle = {
    position: 'fixed',
    bottom: theme.spacing.lg,
    right: theme.spacing.lg,
    background: typeStyle.background,
    color: type === 'info' ? theme.colors.navy : 'white',
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    borderRadius: theme.radius.lg,
    boxShadow: `0 12px 30px -8px rgba(0, 0, 0, 0.25), 0 8px 20px -5px rgba(0, 0, 0, 0.1)`,
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    zIndex: 2000,
    animation: 'slideUp 200ms cubic-bezier(0.4, 0, 0.2, 1)',
    border: `1px solid ${typeStyle.borderColor}`,
    fontFamily: theme.fontFamily.body,
    letterSpacing: '0.3px',
  };

  const iconStyle = {
    fontSize: '20px',
    fontWeight: 'bold',
    minWidth: '24px',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <div style={toastStyle}>
      <span style={iconStyle}>{typeStyle.icon}</span>
      <span style={{ fontWeight: 500 }}>{message}</span>
    </div>
  );
};

export default Toast;
