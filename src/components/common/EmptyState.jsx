import React from 'react';
import theme from '../../styles/theme';

export const EmptyState = ({
  icon: Icon,
  title,
  description,
  action,
  actionLabel = 'Go Back',
}) => {
  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    textAlign: 'center',
    minHeight: '400px',
  };

  const iconStyle = {
    fontSize: '64px',
    marginBottom: theme.spacing.lg,
    color: theme.colors.gold,
  };

  const titleStyle = {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.md,
  };

  const descriptionStyle = {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.gray[600],
    marginBottom: theme.spacing.lg,
    maxWidth: '400px',
  };

  return (
    <div style={containerStyle}>
      {Icon && (
        <div style={iconStyle}>
          <Icon size={64} />
        </div>
      )}
      {title && <h3 style={titleStyle}>{title}</h3>}
      {description && <p style={descriptionStyle}>{description}</p>}
      {action && action}
    </div>
  );
};

export default EmptyState;
