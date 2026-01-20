import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Filter, Grid3X3, List } from 'lucide-react';
import { Button, Card, Pagination, Skeleton } from '../components/common';
import { useProductStore } from '../store/productStore';
import theme from '../styles/theme';
import { Star } from 'lucide-react';

export const Products = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { products, filteredProducts, filters, setFilter, initializeProducts, loading } = useProductStore();
  const [viewMode, setViewMode] = useState('grid');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const getCategoryTitle = (category) => {
    const categoryTitles = {
      accessories: 'Watches & Accessories',
      wallets: 'Wallets Collection',
      handbags: 'Handbags Collection',
      clothing: 'Clothing',
      shoes: 'Shoes',
      belts: 'Belts',
      jeans: 'Jeans',
      perfumes: 'Perfumes',
    };
    return categoryTitles[category] || 'All Products';
  };

  useEffect(() => {
    initializeProducts();
  }, []);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setFilter('category', category);
    }
  }, [searchParams]);

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const containerStyle = {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xl,
    flexWrap: 'wrap',
    gap: theme.spacing.lg,
  };

  const titleStyle = {
    fontSize: theme.fontSize['3xl'],
    fontWeight: 300,
    color: theme.colors.navy,
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '-0.5px',
  };

  const controlsStyle = {
    display: 'flex',
    gap: theme.spacing.md,
    alignItems: 'center',
  };

  const filterSelectStyle = {
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    border: `1px solid ${theme.colors.gray[300]}`,
    borderBottom: `2px solid ${theme.colors.gold}`,
    borderRadius: '0',
    fontSize: theme.fontSize.sm,
    cursor: 'pointer',
    fontFamily: theme.fontFamily.body,
    background: 'white',
    transition: theme.transition.base,
  };

  const viewButtonStyle = (active) => ({
    padding: theme.spacing.md,
    border: active ? `2px solid ${theme.colors.gold}` : `1px solid ${theme.colors.gray[300]}`,
    background: active ? 'rgba(212, 175, 55, 0.05)' : 'white',
    borderRadius: theme.radius.md,
    cursor: 'pointer',
    color: active ? theme.colors.gold : theme.colors.gray[600],
    transition: theme.transition.base,
    boxShadow: active ? `0 4px 12px -3px rgba(212, 175, 55, 0.15)` : 'none',
  });

  const gridStyle = {
    display: viewMode === 'grid' ? 'grid' : 'flex',
    gridTemplateColumns: viewMode === 'grid' ? 'repeat(4, 1fr)' : 'repeat(1, 1fr)',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
    justifyItems: 'stretch',
    alignItems: 'start',
  };

  const productCardStyle = viewMode === 'list' ? { display: 'flex', gap: theme.spacing.lg } : { display: 'flex', flexDirection: 'column', height: '100%' };

  const productImageStyle = viewMode === 'list'
    ? { width: '150px', height: '150px', objectFit: 'cover', borderRadius: theme.radius.md }
    : { width: '100%', height: '250px', objectFit: 'cover', borderRadius: theme.radius.lg, marginBottom: theme.spacing.md };

  const productInfoStyle = viewMode === 'list' ? { flex: 1 } : {};

  const productNameStyle = {
    fontSize: theme.fontSize.lg,
    fontWeight: 500,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
    fontFamily: theme.fontFamily.body,
    letterSpacing: '0.3px',
  };

  const productPriceStyle = {
    fontSize: theme.fontSize.lg,
    color: theme.colors.gold,
    fontWeight: 600,
    marginBottom: theme.spacing.md,
    fontFamily: theme.fontFamily.body,
    letterSpacing: '0.3px',
  };

  const ratingStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    fontSize: theme.fontSize.sm,
    fontFamily: theme.fontFamily.body,
  };

  const descriptionStyle = {
    color: theme.colors.gray[600],
    marginBottom: theme.spacing.md,
    fontSize: theme.fontSize.sm,
    fontFamily: theme.fontFamily.body,
    lineHeight: '1.5',
    letterSpacing: '0.3px',
  };

  const emptyStyle = {
    textAlign: 'center',
    padding: theme.spacing.xl,
    color: theme.colors.gray[600],
  };

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>{getCategoryTitle(filters.category)}</h1>
        <div style={controlsStyle}>
          <select
            style={filterSelectStyle}
            value={filters.sortBy}
            onChange={(e) => setFilter('sortBy', e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest</option>
          </select>

          <Button
            size="sm"
            variant={viewMode === 'grid' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('grid')}
            style={viewButtonStyle(viewMode === 'grid')}
          >
            <Grid3X3 size={20} />
          </Button>
          <Button
            size="sm"
            variant={viewMode === 'list' ? 'primary' : 'secondary'}
            onClick={() => setViewMode('list')}
            style={viewButtonStyle(viewMode === 'list')}
          >
            <List size={20} />
          </Button>
        </div>
      </div>

      {/* Filter Info */}
      {filters.category !== 'all' && (
        <div style={{ marginBottom: theme.spacing.lg, color: theme.colors.gray[600] }}>
          Category: <strong>{filters.category}</strong>
          <button
            onClick={() => setFilter('category', 'all')}
            style={{ marginLeft: theme.spacing.md, background: 'none', border: 'none', cursor: 'pointer', color: theme.colors.primary }}
          >
            Clear
          </button>
        </div>
      )}

      {/* Products Grid/List */}
      {loading ? (
        <div style={gridStyle}>
          {Array(8).fill().map((_, i) => (
            <div key={i}>
              <Skeleton height="250px" borderRadius={theme.radius.lg} />
              <Skeleton width="80%" style={{ marginTop: theme.spacing.md }} />
              <Skeleton width="60%" style={{ marginTop: theme.spacing.sm }} />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div style={emptyStyle}>
          <h3 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>No products found</h3>
          <p>Try adjusting your filters or search criteria</p>
        </div>
      ) : (
        <>
          <div style={gridStyle}>
            {paginatedProducts.map((product) => (
              <Card
                key={product.id}
                variant="elevated"
                hoverable
                onClick={() => navigate(`/product/${product.id}`)}
                style={productCardStyle}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={productImageStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = viewMode === 'grid' ? 'scale(1.05)' : 'none';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
                <div style={productInfoStyle}>
                  <h3 style={productNameStyle}>{product.name}</h3>
                  <div style={productPriceStyle}>₹{product.price.toLocaleString()}</div>
                  <div style={ratingStyle}>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {Array(5).fill().map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          style={{
                            fill: i < Math.floor(product.rating) ? theme.colors.gold : theme.colors.gray[300],
                            color: i < Math.floor(product.rating) ? theme.colors.gold : theme.colors.gray[300],
                          }}
                        />
                      ))}
                    </div>
                    <span>({product.reviews})</span>
                  </div>
                  {viewMode === 'list' && <p style={descriptionStyle}>{product.description}</p>}
                  <Button fullWidth variant={product.stock > 0 ? 'primary' : 'secondary'} style={{ marginBottom: theme.spacing.md }}>
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Products;
