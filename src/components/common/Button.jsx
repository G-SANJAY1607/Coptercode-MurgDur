import React from 'react';
import theme from '../../styles/theme';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  icon: Icon = null,
  iconPosition = 'left',
  onClick,
  className = '',
  type = 'button',
  ...props
}) => {
  const variants = {
    primary: {
      background: `linear-gradient(135deg, ${theme.colors.gold} 0%, #C9A949 100%)`,
      color: theme.colors.navy,
      border: 'none',
      boxShadow: `0 8px 20px -5px rgba(212, 175, 55, 0.3)`,
    },
    secondary: {
      background: 'transparent',
      color: theme.colors.navy,
      border: `2px solid ${theme.colors.gold}`,
      boxShadow: 'none',
    },
    ghost: {
      background: 'transparent',
      color: theme.colors.navy,
      border: 'none',
      boxShadow: 'none',
    },
    danger: {
      background: `linear-gradient(135deg, ${theme.colors.error} 0%, #DC2626 100%)`,
      color: 'white',
      border: 'none',
      boxShadow: `0 8px 20px -5px rgba(239, 68, 68, 0.3)`,
    },
  };

  const sizes = {
    sm: {
      padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
      fontSize: theme.typography.fontSize.sm,
      letterSpacing: '0.5px',
    },
    md: {
      padding: `${theme.spacing.md} ${theme.spacing.xl}`,
      fontSize: theme.typography.fontSize.base,
      letterSpacing: '0.3px',
    },
    lg: {
      padding: `${theme.spacing.lg} ${theme.spacing['2xl']}`,
      fontSize: theme.typography.fontSize.lg,
      letterSpacing: '0.3px',
    },
  };

  const variantStyle = variants[variant] || variants.primary;
  const sizeStyle = sizes[size] || sizes.md;

  const buttonStyle = {
    ...variantStyle,
    ...sizeStyle,
    fontWeight: theme.typography.fontWeight.semibold,
    borderRadius: theme.radius.lg,
    transition: theme.transition.base,
    opacity: disabled ? 0.6 : 1,
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: fullWidth ? '100%' : 'auto',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    textTransform: 'uppercase',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <button
      style={buttonStyle}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button button-${variant} button-${size} ${className}`}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.target.style.transform = 'translateY(-3px)';
          e.target.style.boxShadow = `0 12px 30px -8px rgba(212, 175, 55, 0.4)`;
          e.target.style.letterSpacing = '0.6px';
        }
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'translateY(0)';
        e.target.style.boxShadow = variantStyle.boxShadow || 'none';
        e.target.style.letterSpacing = sizeStyle.letterSpacing;
      }}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={20} aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={20} aria-hidden="true" />}
    </button>
  );
};

export default Button;
