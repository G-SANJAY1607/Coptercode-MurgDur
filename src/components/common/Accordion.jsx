import React, { useState } from 'react';
import theme from '../../styles/theme';

export const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const accordionStyle = {
    borderTop: `1px solid ${theme.colors.gray[200]}`,
  };

  const itemStyle = {
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
  };

  const headerStyle = (isOpen) => ({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    width: '100%',
    fontWeight: theme.typography.fontWeight.semibold,
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.navy,
    transition: theme.transition.fast,
  });

  const contentStyle = (isOpen) => ({
    padding: isOpen ? theme.spacing.lg : 0,
    overflow: isOpen ? 'visible' : 'hidden',
    maxHeight: isOpen ? '1000px' : 0,
    transition: `all ${theme.transition.base}`,
    color: theme.colors.gray[600],
    backgroundColor: theme.colors.gray[50],
  });

  const indicatorStyle = (isOpen) => ({
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
    transition: theme.transition.fast,
  });

  return (
    <div style={accordionStyle}>
      {items.map((item, index) => (
        <div key={index} style={itemStyle}>
          <button
            style={headerStyle(openIndex === index)}
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
          >
            <span>{item.title}</span>
            <span style={indicatorStyle(openIndex === index)}>▼</span>
          </button>
          <div style={contentStyle(openIndex === index)}>
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
