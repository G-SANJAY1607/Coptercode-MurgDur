import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Card } from '../components/common';
import theme from '../styles/theme';
import { Star, ArrowRight, Package, Shield, Truck } from 'lucide-react';
import { useProductStore } from '../store/productStore';

export const Home = () => {
  const navigate = useNavigate();
  const { products, initializeProducts } = useProductStore();
  const [featuredProducts, setFeaturedProducts] = useState([]);

  const categoryImages = {
    watch: '/watch.png',
    wallet: '/wallet.png',
    handbag: '/Gold Leather Handbag.png',
    accessories: '/Sunglasses.png',
  };

  useEffect(() => {
    initializeProducts();
  }, []);

  useEffect(() => {
    setFeaturedProducts(products.slice(0, 4));
  }, [products]);

  const heroStyle = {
    background: '#FFFFFF',
    color: '#1a1a1a',
    padding: `${theme.spacing['2xl']} ${theme.spacing.lg}`,
    textAlign: 'center',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '600px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: `inset 0 -2px 20px rgba(0, 0, 0, 0.05)`,
    borderBottom: `1px solid #E0E0E0`,
  };

  const heroContentStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    animation: 'slideUp 600ms cubic-bezier(0.4, 0, 0.2, 1)',
  };

  const heroTitleStyle = {
    fontSize: '42px',
    fontWeight: 300,
    marginBottom: theme.spacing.lg,
    lineHeight: '1.2',
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '-1px',
  };

  const heroSubtitleStyle = {
    fontSize: theme.fontSize.lg,
    color: '#666666',
    marginBottom: theme.spacing.xl,
    fontFamily: theme.fontFamily.body,
    letterSpacing: '0.5px',
    fontWeight: 300,
  };

  const sectionStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
  };

  const sectionTitleStyle = {
    fontSize: theme.fontSize['3xl'],
    fontWeight: 300,
    color: theme.colors.navy,
    marginBottom: theme.spacing.xl,
    textAlign: 'center',
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '-0.5px',
  };

  const productsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  };

  const productCardStyle = {
    cursor: 'pointer',
  };

  const productImageStyle = {
    width: '100%',
    height: '280px',
    objectFit: 'cover',
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.md,
    transition: theme.transition.base,
    boxShadow: `0 4px 12px -3px rgba(15, 23, 42, 0.1)`,
  };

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
    color: theme.colors.gray[600],
    fontFamily: theme.fontFamily.body,
  };

  const categoryGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  };

  const categoryCardStyle = {
    position: 'relative',
    overflow: 'hidden',
    borderRadius: theme.radius.lg,
    background: '#F5F5F5',
    cursor: 'pointer',
  };

  const categoryImageStyle = {
    width: '100%',
    height: '320px',
    objectFit: 'cover',
    display: 'block',
    transition: 'all 0.3s ease',
  };

  const categoryLabelStyle = {
    position: 'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    padding: theme.spacing.lg,
    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
    color: 'white',
    fontSize: theme.fontSize.lg,
    fontWeight: 600,
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '0.5px',
  };

  const featuresStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: theme.spacing.lg,
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    background: `linear-gradient(135deg, ${theme.colors.cream} 0%, rgba(244, 228, 193, 0.5) 100%)`,
    borderRadius: theme.radius.lg,
    border: `1px solid rgba(212, 175, 55, 0.1)`,
  };

  const featureStyle = {
    textAlign: 'center',
  };

  const featureIconStyle = {
    color: theme.colors.gold,
    marginBottom: theme.spacing.md,
  };

  const featureTitleStyle = {
    fontSize: theme.fontSize.lg,
    fontWeight: 600,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '0.3px',
  };

  const ctaStyle = {
    background: `linear-gradient(135deg, ${theme.colors.gold} 0%, #C9A949 100%)`,
    color: theme.colors.navy,
    padding: `${theme.spacing['2xl']} ${theme.spacing.lg}`,
    textAlign: 'center',
    borderRadius: theme.radius.lg,
    marginTop: theme.spacing.xl,
    boxShadow: `0 12px 30px -8px rgba(212, 175, 55, 0.3)`,
  };

  const ctaTitleStyle = {
    fontSize: theme.fontSize['2xl'],
    fontWeight: 400,
    marginBottom: theme.spacing.md,
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '-0.5px',
  };

  return (
    <>
      {/* Hero Section */}
      <section style={heroStyle}>
        <div style={heroContentStyle}>
          <h1 style={heroTitleStyle}>
            <span style={{ color: theme.colors.gold }}>MURGDUR</span>
            <br />
            Luxury Redefined
          </h1>
          <p style={heroSubtitleStyle}>
            Discover our exclusive collection of premium handbags, wallets, clothing, and more. Crafted for the most elegant customers.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/products')}
            style={{ marginRight: theme.spacing.md }}
          >
            Shop Now
          </Button>
          <Button variant="secondary" size="lg" onClick={() => navigate('/search')}>
            Explore Collection
          </Button>
        </div>
      </section>

      {/* Featured Products */}
      <section style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Featured Collections</h2>
        <div style={productsGridStyle}>
          {featuredProducts.map((product) => (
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
                loading="lazy"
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
                <span>({product.reviews} reviews)</span>
              </div>
              <Button fullWidth variant={product.stock > 0 ? 'primary' : 'secondary'}>
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Categories with Navigation */}
      <section style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Featured Categories</h2>
        <div style={categoryGridStyle}>
          {/* Watches */}
          <div
            style={categoryCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
              e.currentTarget.style.boxShadow = `0 12px 24px rgba(0, 0, 0, 0.15)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = `none`;
            }}
            onClick={() => navigate('/products?category=accessories')}
          >
            <img
              src={categoryImages.watch}
              alt="Watches"
              style={categoryImageStyle}
            />
            <div style={categoryLabelStyle}>
              Watches
            </div>
          </div>

          {/* Wallets */}
          <div
            style={categoryCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
              e.currentTarget.style.boxShadow = `0 12px 24px rgba(0, 0, 0, 0.15)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = `none`;
            }}
            onClick={() => navigate('/products?category=wallets')}
          >
            <img
              src={categoryImages.wallet}
              alt="Wallets"
              style={categoryImageStyle}
            />
            <div style={categoryLabelStyle}>
              Wallets
            </div>
          </div>

          {/* Handbags */}
          <div
            style={categoryCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
              e.currentTarget.style.boxShadow = `0 12px 24px rgba(0, 0, 0, 0.15)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = `none`;
            }}
            onClick={() => navigate('/products?category=handbags')}
          >
            <img
              src={categoryImages.handbag}
              alt="Handbags"
              style={categoryImageStyle}
            />
            <div style={categoryLabelStyle}>
              Handbags
            </div>
          </div>

          {/* Accessories */}
          <div
            style={categoryCardStyle}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
              e.currentTarget.style.boxShadow = `0 12px 24px rgba(0, 0, 0, 0.15)`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = `none`;
            }}
            onClick={() => navigate('/products?category=accessories')}
          >
            <img
              src={categoryImages.accessories}
              alt="Accessories"
              style={categoryImageStyle}
            />
            <div style={categoryLabelStyle}>
              Accessories
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={sectionStyle}>
        <div style={featuresStyle}>
          <div style={featureStyle}>
            <div style={featureIconStyle}>
              <Truck size={48} />
            </div>
            <h3 style={featureTitleStyle}>Fast Shipping</h3>
            <p style={{ color: theme.colors.gray[600] }}>
              Free shipping on orders over $500. Worldwide delivery.
            </p>
          </div>
          <div style={featureStyle}>
            <div style={featureIconStyle}>
              <Shield size={48} />
            </div>
            <h3 style={featureTitleStyle}>Secure Payment</h3>
            <p style={{ color: theme.colors.gray[600] }}>
              100% secure transactions with industry-leading encryption.
            </p>
          </div>
          <div style={featureStyle}>
            <div style={featureIconStyle}>
              <Package size={48} />
            </div>
            <h3 style={featureTitleStyle}>Easy Returns</h3>
            <p style={{ color: theme.colors.gray[600] }}>
              30-day money-back guarantee on all purchases.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={sectionStyle}>
        <div style={ctaStyle}>
          <h2 style={ctaTitleStyle}>Exclusive Membership Benefits</h2>
          <p style={{ marginBottom: theme.spacing.lg, fontSize: theme.typography.fontSize.lg }}>
            Join our VIP club and enjoy exclusive discounts, early access to new collections, and personalized styling advice.
          </p>
          <Button variant="secondary" onClick={() => navigate('/profile')}>
            Become a Member <ArrowRight size={16} style={{ marginLeft: theme.spacing.sm }} />
          </Button>
        </div>
      </section>
    </>
  );
};

export default Home;
