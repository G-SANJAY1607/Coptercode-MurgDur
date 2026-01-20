import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button, Card, Tabs, Accordion } from '../components/common';
import { useProductStore } from '../store/productStore';
import { useCartStore } from '../store/cartStore';
import { useUIStore } from '../store/uiStore';
import theme from '../styles/theme';
import { Star, Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react';

export const ProductDetails = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { selectProduct, selectedProduct, products, initializeProducts } = useProductStore();
  const { addItem } = useCartStore();
  const showToast = useUIStore((state) => state.showToast);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (products.length === 0) {
      initializeProducts();
    } else {
      selectProduct(parseInt(productId));
    }
  }, [productId, products]);

  if (!selectedProduct) {
    return <div style={{ padding: theme.spacing.xl, textAlign: 'center' }}>Loading...</div>;
  }

  const handleAddToCart = () => {
    addItem(selectedProduct, quantity);
    showToast(`Added ${quantity} item(s) to cart!`, 'success');
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
  };

  const breadcrumbStyle = {
    display: 'flex',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.xl,
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.gray[600],
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  };

  const imageContainerStyle = {
    position: 'relative',
  };

  const imageStyle = {
    width: '100%',
    height: '500px',
    objectFit: 'cover',
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.md,
  };

  const detailsStyle = {
    display: 'flex',
    flexDirection: 'column',
  };

  const nameStyle = {
    fontSize: theme.fontSize['3xl'],
    fontWeight: 300,
    color: theme.colors.navy,
    marginBottom: theme.spacing.md,
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '-0.5px',
  };

  const ratingContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
  };

  const priceStyle = {
    fontSize: theme.fontSize['2xl'],
    color: theme.colors.gold,
    fontWeight: 600,
    marginBottom: theme.spacing.md,
    fontFamily: theme.fontFamily.body,
    letterSpacing: '0.3px',
  };

  const ratingStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  };

  const stockStyle = {
    color: selectedProduct.stock > 0 ? '#10B981' : '#EF4444',
    fontWeight: 600,
    marginBottom: theme.spacing.lg,
    fontFamily: theme.fontFamily.body,
    fontSize: theme.fontSize.sm,
    letterSpacing: '0.3px',
  };

  const descriptionStyle = {
    color: theme.colors.gray[700],
    lineHeight: '1.7',
    marginBottom: theme.spacing.lg,
    fontFamily: theme.fontFamily.body,
    fontSize: theme.fontSize.base,
    letterSpacing: '0.3px',
  };

  const controlsStyle = {
    display: 'flex',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    alignItems: 'center',
  };

  const quantityControlStyle = {
    display: 'flex',
    border: `1px solid ${theme.colors.gray[300]}`,
    borderRadius: theme.radius.md,
    overflow: 'hidden',
  };

  const quantityButtonStyle = {
    background: theme.colors.gray[100],
    border: 'none',
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    cursor: 'pointer',
    transition: theme.transition.fast,
  };

  const quantityInputStyle = {
    border: 'none',
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    textAlign: 'center',
    width: '60px',
    fontSize: theme.fontSize.base,
    fontFamily: theme.fontFamily.body,
    background: 'white',
    color: '#000000',
    fontWeight: 600,
  };

  const actionButtonsStyle = {
    display: 'flex',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  };

  const featuresStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: theme.spacing.lg,
    padding: theme.spacing.lg,
    background: theme.colors.gray[50],
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.lg,
  };

  const featureStyle = {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing.sm,
  };

  const featureIconStyle = {
    color: theme.colors.gold,
  };

  const tabs = [
    {
      id: 'description',
      label: 'Description',
      content: (
        <div>
          <h3 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Product Details</h3>
          <p style={descriptionStyle}>{selectedProduct.description}</p>
          <div style={{ marginTop: theme.spacing.lg }}>
            <h4 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Features:</h4>
            <ul style={{ color: theme.colors.gray[600], lineHeight: '1.8', marginLeft: theme.spacing.lg }}>
              <li>Premium quality materials</li>
              <li>Expert handcrafted design</li>
              <li>Luxury packaging included</li>
              <li>Lifetime authenticity guarantee</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'reviews',
      label: 'Reviews',
      content: (
        <div>
          <h3 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>
            Customer Reviews ({selectedProduct.reviews})
          </h3>
          <Accordion
            items={[
              {
                title: `⭐ 5 stars - Excellent product`,
                content: 'This is an amazing product! Absolutely love it. Highly recommended to all luxury shoppers.',
              },
              {
                title: `⭐ 5 stars - Worth every penny`,
                content: 'The quality is exceptional. It arrived beautifully packaged. Will definitely buy again!',
              },
              {
                title: `⭐ 4 stars - Very good`,
                content: 'Great product, slightly smaller than expected but overall very satisfied.',
              },
            ]}
          />
        </div>
      ),
    },
    {
      id: 'shipping',
      label: 'Shipping & Returns',
      content: (
        <div>
          <h3 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Shipping Information</h3>
          <div style={{ ...descriptionStyle, marginBottom: theme.spacing.lg }}>
            <strong>Standard Shipping:</strong> 5-7 business days
            <br />
            <strong>Express Shipping:</strong> 2-3 business days
            <br />
            <strong>International:</strong> 10-15 business days
          </div>

          <h3 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Returns & Exchanges</h3>
          <p style={descriptionStyle}>
            We offer a 30-day money-back guarantee on all purchases. Items must be in original condition with all packaging and documentation. Free return shipping is available for defective items.
          </p>
        </div>
      ),
    },
  ];

  const relatedProducts = products.filter(
    (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
  ).slice(0, 4);

  return (
    <div style={containerStyle}>
      {/* Breadcrumb */}
      <div style={breadcrumbStyle}>
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          Home
        </span>
        <span>/</span>
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/products')}>
          Products
        </span>
        <span>/</span>
        <span>{selectedProduct.name}</span>
      </div>

      {/* Product Details */}
      <div style={gridStyle}>
        <div style={imageContainerStyle}>
          <img src={selectedProduct.image} alt={selectedProduct.name} loading="lazy" style={imageStyle} />
          <div style={{ display: 'flex', gap: theme.spacing.md }}>
            <Card style={{ flex: 1 }} variant="outlined">
              <img
                src={selectedProduct.image}
                alt={`${selectedProduct.name} thumbnail`}
                loading="lazy"
                style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: theme.radius.md }}
              />
            </Card>
          </div>
        </div>

        <div style={detailsStyle}>
          <h1 style={nameStyle}>{selectedProduct.name}</h1>
          <div style={priceStyle}>₹{selectedProduct.price.toLocaleString()}</div>

          <div style={ratingStyle}>
            <div style={{ display: 'flex', gap: '2px' }}>
              {Array(5).fill().map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  style={{
                    fill: i < Math.floor(selectedProduct.rating) ? theme.colors.gold : theme.colors.gray[300],
                    color: i < Math.floor(selectedProduct.rating) ? theme.colors.gold : theme.colors.gray[300],
                  }}
                />
              ))}
            </div>
            <span>{selectedProduct.rating.toFixed(1)} out of 5</span>
            <span style={{ color: theme.colors.gray[600] }}>({selectedProduct.reviews} reviews)</span>
          </div>

          <div style={stockStyle}>
            {selectedProduct.stock > 0
              ? `✓ In Stock (${selectedProduct.stock} available)`
              : '✕ Out of Stock'}
          </div>

          <p style={descriptionStyle}>{selectedProduct.description}</p>

          {/* Features */}
          <div style={featuresStyle}>
            <div style={featureStyle}>
              <div style={featureIconStyle}>
                <Truck size={24} />
              </div>
              <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>Free Shipping</span>
              <span style={{ fontSize: theme.typography.fontSize.sm }}>On orders $500+</span>
            </div>
            <div style={featureStyle}>
              <div style={featureIconStyle}>
                <Shield size={24} />
              </div>
              <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>Secure Guarantee</span>
              <span style={{ fontSize: theme.typography.fontSize.sm }}>100% authentic</span>
            </div>
            <div style={featureStyle}>
              <div style={featureIconStyle}>
                <RotateCcw size={24} />
              </div>
              <span style={{ fontWeight: theme.typography.fontWeight.semibold }}>Easy Returns</span>
              <span style={{ fontSize: theme.typography.fontSize.sm }}>30-day guarantee</span>
            </div>
          </div>

          {/* Controls */}
          <div style={controlsStyle}>
            <div style={quantityControlStyle}>
              <button
                style={quantityButtonStyle}
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={quantityInputStyle}
              />
              <button
                style={quantityButtonStyle}
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div style={actionButtonsStyle}>
            <Button
              size="lg"
              fullWidth
              onClick={handleAddToCart}
              disabled={selectedProduct.stock === 0}
            >
              Add to Cart
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => setIsFavorite(!isFavorite)}
              style={{ width: 'auto' }}
            >
              <Heart
                size={20}
                style={{ fill: isFavorite ? theme.colors.error : 'none' }}
                color={isFavorite ? theme.colors.error : 'currentColor'}
              />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => {
                navigator.share?.({
                  title: selectedProduct.name,
                  text: selectedProduct.description,
                });
              }}
              style={{ width: 'auto' }}
            >
              <Share2 size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <section style={{ marginBottom: theme.spacing.xl }}>
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 style={{ fontSize: theme.typography.fontSize['2xl'], color: theme.colors.navy, marginBottom: theme.spacing.lg }}>
            You May Also Like
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: theme.spacing.lg,
          }}>
            {relatedProducts.map((product) => (
              <Card
                key={product.id}
                variant="elevated"
                hoverable
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: theme.radius.lg, marginBottom: theme.spacing.md }}
                />
                <h3 style={{ fontSize: theme.typography.fontSize.base, fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.navy, marginBottom: theme.spacing.sm }}>
                  {product.name}
                </h3>
                <div style={{ color: theme.colors.gold, fontWeight: theme.typography.fontWeight.bold }}>
                  ₹{product.price.toLocaleString()}
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
