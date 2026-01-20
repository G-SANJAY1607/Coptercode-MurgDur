import React from 'react';
import theme from '../../styles/theme';

export const DataTable = ({
  columns,
  data,
  loading = false,
  empty = false,
  onRowClick,
  selectable = false,
  selectedRows = [],
  onSelectionChange,
}) => {
  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
    boxShadow: theme.shadow.md,
  };

  const theadStyle = {
    backgroundColor: theme.colors.navy,
  };

  const thStyle = {
    padding: theme.spacing.md,
    textAlign: 'left',
    fontWeight: theme.typography.fontWeight.semibold,
    color: 'white',
    borderBottom: `2px solid ${theme.colors.gray[300]}`,
  };

  const tdStyle = {
    padding: theme.spacing.md,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
  };

  const trStyle = (isHovered) => ({
    backgroundColor: isHovered ? theme.colors.gray[50] : 'white',
    cursor: onRowClick ? 'pointer' : 'default',
    transition: theme.transition.fast,
  });

  const checkboxStyle = {
    cursor: 'pointer',
    accentColor: theme.colors.gold,
  };

  if (empty) {
    return (
      <div style={{
        padding: theme.spacing.xl,
        textAlign: 'center',
        color: theme.colors.gray[500],
      }}>
        No data available
      </div>
    );
  }

  return (
    <table style={tableStyle}>
      <thead style={theadStyle}>
        <tr>
          {selectable && (
            <th style={thStyle}>
              <input
                type="checkbox"
                style={checkboxStyle}
                onChange={(e) => {
                  if (e.target.checked) {
                    onSelectionChange(data.map((_, i) => i));
                  } else {
                    onSelectionChange([]);
                  }
                }}
                checked={selectedRows.length === data.length && data.length > 0}
              />
            </th>
          )}
          {columns.map((col) => (
            <th key={col.key} style={thStyle}>
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIdx) => (
          <tr
            key={rowIdx}
            style={trStyle(false)}
            onClick={() => onRowClick && onRowClick(row)}
            onMouseEnter={(e) => {
              if (onRowClick) {
                e.currentTarget.style.backgroundColor = theme.colors.gray[50];
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
            }}
          >
            {selectable && (
              <td style={tdStyle}>
                <input
                  type="checkbox"
                  style={checkboxStyle}
                  checked={selectedRows.includes(rowIdx)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      onSelectionChange([...selectedRows, rowIdx]);
                    } else {
                      onSelectionChange(selectedRows.filter((i) => i !== rowIdx));
                    }
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              </td>
            )}
            {columns.map((col) => (
              <td key={col.key} style={tdStyle}>
                {col.render ? col.render(row[col.key], row) : row[col.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default DataTable;
