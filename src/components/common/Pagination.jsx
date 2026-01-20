import React from 'react';
import theme from '../../styles/theme';

export const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange,
  showFirst = true,
  showLast = true,
}) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);

      if (startPage > 2) pages.push('...');
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      if (endPage < totalPages - 1) pages.push('...');

      pages.push(totalPages);
    }

    return pages;
  };

  const paginationStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    padding: `${theme.spacing.lg} 0`,
  };

  const buttonStyle = (isActive) => ({
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    border: isActive ? 'none' : `2px solid ${theme.colors.gray[300]}`,
    background: isActive ? theme.colors.gold : 'white',
    color: isActive ? theme.colors.navy : theme.colors.gray[700],
    borderRadius: theme.radius.md,
    cursor: 'pointer',
    fontWeight: isActive ? theme.typography.fontWeight.semibold : theme.typography.fontWeight.normal,
    transition: theme.transition.fast,
  });

  return (
    <div style={paginationStyle}>
      {showFirst && (
        <button
          style={buttonStyle(false)}
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
        >
          ← First
        </button>
      )}
      
      {currentPage > 1 && (
        <button
          style={buttonStyle(false)}
          onClick={() => onPageChange(currentPage - 1)}
        >
          ‹ Prev
        </button>
      )}

      {getPageNumbers().map((page, idx) => (
        <button
          key={idx}
          style={buttonStyle(page === currentPage)}
          onClick={() => typeof page === 'number' && onPageChange(page)}
          disabled={page === '...'}
        >
          {page}
        </button>
      ))}

      {currentPage < totalPages && (
        <button
          style={buttonStyle(false)}
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next ›
        </button>
      )}

      {showLast && (
        <button
          style={buttonStyle(false)}
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          Last →
        </button>
      )}
    </div>
  );
};

export default Pagination;
