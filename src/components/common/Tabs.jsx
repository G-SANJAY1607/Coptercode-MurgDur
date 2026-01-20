import React from 'react';
import theme from '../../styles/theme';

export const Tabs = ({ tabs, activeTab, onChange }) => {
  const tabsStyle = {
    display: 'flex',
    borderBottom: `2px solid ${theme.colors.gray[200]}`,
    gap: theme.spacing.lg,
  };

  const tabStyle = (isActive) => ({
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    fontWeight: isActive ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal,
    color: isActive ? theme.colors.navy : theme.colors.gray[500],
    borderBottom: isActive ? `3px solid ${theme.colors.gold}` : 'none',
    transition: theme.transition.fast,
    fontSize: theme.typography.fontSize.base,
  });

  const contentStyle = {
    padding: `${theme.spacing.lg} 0`,
  };

  return (
    <>
      <div style={tabsStyle}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            style={tabStyle(activeTab === tab.id)}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={contentStyle}>
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </>
  );
};

export default Tabs;
