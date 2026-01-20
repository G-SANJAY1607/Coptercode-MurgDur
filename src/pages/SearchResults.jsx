import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Button, Card, Skeleton } from '../components/common';
import { useProductStore } from '../store/productStore';
import theme from '../styles/theme';
import { Star } from 'lucide-react';

export const SearchResults = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, filteredProducts, filters, setFilter, initializeProducts, loading } = useProductStore();
  const [searchInput, setSearchInput] = useState(searchParams.get('q') || '');

  React.useEffect(() => {
    if (products.length === 0) {
      initializeProducts();
    }
    const query = searchParams.get('q');
    if (query) {
      setFilter('searchQuery', query);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setFilter('searchQuery', searchInput);
      setSearchParams({ q: searchInput });
    }
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setFilter('searchQuery', '');
    setSearchParams({});
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
  };

  const searchBarStyle = {
    background: theme.colors.navy,
    padding: `${theme.spacing.lg} 0`,
    marginBottom: theme.spacing.xl,
  };

  const searchBarContentStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 ${theme.spacing.lg}`,
  };

  const formStyle = {
    display: 'flex',
    gap: theme.spacing.md,
  };

  const inputStyle = {
    flex: 1,
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    border: 'none',
    borderRadius: theme.radius.md,
    fontSize: theme.typography.fontSize.base,
  };

  const titleStyle = {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.lg,
  };

  const resultsInfoStyle = {
    color: theme.colors.gray[600],
    marginBottom: theme.spacing.xl,
    fontSize: theme.typography.fontSize.base,
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const productImageStyle = {
    width: '100%',
    height: '250px',
    objectFit: 'cover',
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.md,
  };

  const productNameStyle = {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
  };

  const productPriceStyle = {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.gold,
    fontWeight: theme.typography.fontWeight.bold,
    marginBottom: theme.spacing.md,
  };

  const emptyStyle = {
    textAlign: 'center',
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    color: theme.colors.gray[600],
  };

  const ratingStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.fontSize.sm,
  };

  return (
    <>
      {/* Search Bar */}
      <div style={searchBarStyle}>
        <div style={searchBarContentStyle}>
          <form onSubmit={handleSearch} style={formStyle}>
            <input
              type="text"
              placeholder="Search for products..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={inputStyle}
            />
            <Button type="submit">
              <Search size={20} />
            </Button>
            {searchInput && (
              <Button variant="secondary" onClick={handleClearSearch}>
                <X size={20} />
              </Button>
            )}
          </form>
        </div>
      </div>

      {/* Results */}
      <div style={containerStyle}>
        <h1 style={titleStyle}>Search Results</h1>

        {filters.searchQuery && (
          <div style={resultsInfoStyle}>
            Found {filteredProducts.length} result
            {filteredProducts.length !== 1 ? 's' : ''} for "
            <strong>{filters.searchQuery}</strong>"
          </div>
        )}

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
            <p style={{ marginBottom: theme.spacing.lg }}>
              Try searching for different keywords or browse our collections.
            </p>
            <Button onClick={() => navigate('/products')}>Browse All Products</Button>
          </div>
        ) : (
          <div style={gridStyle}>
            {filteredProducts.map((product) => (
              <Card
                key={product.id}
                variant="elevated"
                hoverable
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={productImageStyle}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                />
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
                <Button fullWidth variant={product.stock > 0 ? 'primary' : 'secondary'}>
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default SearchResults;
