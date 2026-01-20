import React from 'react';
import theme from '../../styles/theme';

export const Card = ({
  children,
  variant = 'default',
  hoverable = false,
  onClick,
  className = '',
  style = {},
}) => {
  const variants = {
    default: {
      background: 'white',
      border: `1px solid ${theme.colors.gray[200]}`,
      boxShadow: theme.shadow.md,
    },
    elevated: {
      background: 'white',
      boxShadow: theme.shadow.lg,
      border: 'none',
    },
    outlined: {
      background: 'white',
      border: `2px solid ${theme.colors.gold}`,
      boxShadow: `0 8px 20px -5px rgba(212, 175, 55, 0.15)`,
    },
  };

  const variantStyle = variants[variant] || variants.default;

  const cardStyle = {
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    transition: theme.transition.base,
    cursor: hoverable ? 'pointer' : 'default',
    ...variantStyle,
    ...style,
  };

  return (
    <div
      style={cardStyle}
      className={`card card-${variant} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : 'group'}
      tabIndex={hoverable || onClick ? 0 : -1}
      aria-label={className ? `${className} card` : 'card'}
      onMouseEnter={(e) => {
        if (hoverable) {
          e.currentTarget.style.transform = 'translateY(-8px)';
          e.currentTarget.style.boxShadow = `0 20px 40px -10px rgba(212, 175, 55, 0.25)`;
        }
      }}
      onMouseLeave={(e) => {
        if (hoverable) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = variantStyle.boxShadow || 'none';
        }
      }}
    >
      {children}
    </div>
  );
};

export default Card;
