import React, { useState } from 'react';
import theme from '../../styles/theme';

export const Input = ({
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  disabled = false,
  required = false,
  icon: Icon = null,
  iconPosition = 'left',
  helperText,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const inputStyle = {
    width: '100%',
    padding: `${theme.spacing.md} ${theme.spacing.md}`,
    paddingLeft: Icon && iconPosition === 'left' ? '40px' : theme.spacing.md,
    paddingRight: Icon && iconPosition === 'right' ? '40px' : theme.spacing.md,
    fontSize: theme.fontSize.base,
    fontFamily: theme.fontFamily.body,
    border: 'none',
    borderBottom: `2px solid ${error ? '#DC2626' : isFocused ? theme.colors.gold : theme.colors.gray[300]}`,
    transition: theme.transition.base,
    backgroundColor: isFocused ? '#FAFAF8' : 'white',
    outline: 'none',
    color: theme.colors.gray[900],
    letterSpacing: '0.3px',
    boxShadow: isFocused ? `0 4px 12px -3px rgba(212, 175, 55, 0.15)` : 'none',
  };

  const containerStyle = {
    marginBottom: theme.spacing.lg,
  };

  const labelStyle = {
    display: 'block',
    marginBottom: theme.spacing.sm,
    fontWeight: 600,
    fontSize: theme.fontSize.sm,
    color: isFocused ? theme.colors.gold : theme.colors.gray[700],
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    transition: theme.transition.base,
    fontFamily: theme.fontFamily.body,
  };

  const iconStyle = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
    color: isFocused ? theme.colors.gold : theme.colors.gray[400],
    transition: theme.transition.base,
  };

  const errorStyle = {
    color: '#DC2626',
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing.sm,
    fontFamily: theme.fontFamily.body,
  };

  const wrapperStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  };

  return (
    <div style={containerStyle}>
      {label && (
        <label htmlFor={name} style={labelStyle}>
          {label}
          {required && <span style={{ color: '#DC2626' }}> *</span>}
        </label>
      )}
      <div style={wrapperStyle}>
        <input
          style={{
            ...inputStyle,
            opacity: disabled ? 0.6 : 1,
            cursor: disabled ? 'not-allowed' : 'text',
          }}
          type={type}
          id={name}
          name={name}
          aria-required={required}
          aria-invalid={!!error}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          disabled={disabled}
          {...props}
        />
        {Icon && (
          <span style={{ ...iconStyle, [iconPosition]: '12px' }}>
            <Icon size={20} aria-hidden="true" />
          </span>
        )}
      </div>
      {error && <div style={errorStyle}>{error}</div>}
      {helperText && !error && (
        <div style={{ ...errorStyle, color: theme.colors.gray[500], fontWeight: 400 }}>
          {helperText}
        </div>
      )}
    </div>
  );
};

export default Input;
