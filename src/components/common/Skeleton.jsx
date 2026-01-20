import React from 'react';
import theme from '../../styles/theme';

export const Skeleton = ({
  width = '100%',
  height = '20px',
  borderRadius = theme.radius.md,
  count = 1,
  style = {},
}) => {
  const skeletonStyle = {
    background: `linear-gradient(90deg, ${theme.colors.gray[200]} 25%, ${theme.colors.gray[100]} 50%, ${theme.colors.gray[200]} 75%)`,
    backgroundSize: '200% 100%',
    animation: 'pulse 2s infinite',
    borderRadius,
    width,
    height,
    ...style,
  };

  return (
    <>
      {Array(count).fill().map((_, i) => (
        <div key={i} style={{ ...skeletonStyle, marginBottom: i < count - 1 ? theme.spacing.md : 0 }} />
      ))}
    </>
  );
};

export default Skeleton;
