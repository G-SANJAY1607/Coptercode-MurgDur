import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Button, Card, EmptyState } from '../components/common';
import { useCartStore } from '../store/cartStore';
import { useProductStore } from '../store/productStore';
import theme from '../styles/theme';

export const Cart = () => {
  const navigate = useNavigate();
  const { items, removeItem, updateQuantity, getSubtotal, getTaxAmount, getTotal, clearCart } = useCartStore();
  const { products, initializeProducts } = useProductStore();
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [suggestedProducts, setSuggestedProducts] = useState([]);

  useEffect(() => {
    initializeProducts();
  }, []);

  useEffect(() => {
    // Get suggested products based on cart items
    if (items.length > 0 && products.length > 0) {
      const cartCategoryies = items.map((item) =>
        products.find((p) => p.id === item.id)?.category
      );
      const suggestions = products
        .filter((p) => !items.some((item) => item.id === p.id))
        .filter((p) => cartCategoryies.includes(p.category))
        .slice(0, 5);
      setSuggestedProducts(suggestions.length > 0 ? suggestions : products.slice(6, 11));
    }
  }, [items, products]);

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${theme.spacing.lg} ${theme.spacing.lg}`,
  };

  const titleStyle = {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.xl,
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr',
    gap: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  };

  const cartItemsStyle = {
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
  };

  const itemStyle = {
    display: 'grid',
    gridTemplateColumns: '120px 1fr 100px auto',
    gap: theme.spacing.lg,
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
    background: 'white',
  };

  const imageStyle = {
    width: '100%',
    height: '120px',
    objectFit: 'cover',
    borderRadius: theme.radius.md,
  };

  const itemDetailsStyle = {
    display: 'flex',
    flexDirection: 'column',
  };

  const itemNameStyle = {
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
  };

  const itemPriceStyle = {
    color: theme.colors.gold,
    fontWeight: theme.typography.fontWeight.bold,
    marginBottom: theme.spacing.sm,
  };

  const quantityControlStyle = {
    display: 'flex',
    alignItems: 'center',
    border: `1px solid ${theme.colors.gray[200]}`,
    borderRadius: theme.radius.sm,
    overflow: 'hidden',
  };

  const quantityButtonStyle = {
    background: theme.colors.gray[100],
    border: 'none',
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    cursor: 'pointer',
    transition: theme.transition.fast,
  };

  const summaryStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.lg,
  };

  const summaryCardStyle = {
    background: 'white',
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    boxShadow: theme.shadow.md,
  };

  const suggestedProductsStyle = {
    marginTop: theme.spacing['2xl'],
    paddingTop: theme.spacing.xl,
    borderTop: `1px solid ${theme.colors.gray[200]}`,
  };

  const suggestedTitleStyle = {
    fontSize: theme.fontSize['2xl'],
    fontWeight: 500,
    color: theme.colors.navy,
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
    fontFamily: theme.fontFamily.heading,
    letterSpacing: '-0.5px',
  };

  const suggestedGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
    gap: theme.spacing.lg,
  };

  const suggestedCardStyle = {
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  };

  const suggestedImageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    borderRadius: theme.radius.lg,
    marginBottom: theme.spacing.md,
  };

  const suggestedNameStyle = {
    fontSize: theme.fontSize.sm,
    fontWeight: 500,
    color: theme.colors.navy,
    marginBottom: theme.spacing.sm,
    fontFamily: theme.fontFamily.body,
  };

  const suggestedPriceStyle = {
    fontSize: theme.fontSize.md,
    color: theme.colors.gold,
    fontWeight: 600,
    marginBottom: theme.spacing.md,
    fontFamily: theme.fontFamily.body,
  };

  const summaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    color: theme.colors.gray[700],
  };

  const totalRowStyle = {
    ...summaryRowStyle,
    borderTop: `1px solid ${theme.colors.gray[200]}`,
    paddingTop: theme.spacing.md,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
  };

  const promoInputStyle = {
    width: '100%',
    padding: theme.spacing.md,
    border: `2px solid ${theme.colors.gray[200]}`,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.fontSize.base,
  };

  const subtotal = getSubtotal();
  const tax = getTaxAmount();
  const total = getTotal();
  const shipping = 50;

  const handlePromoCode = () => {
    if (promoCode === 'LUXURY20') {
      setPromoApplied(true);
    }
  };

  if (items.length === 0) {
    return (
      <div style={containerStyle}>
        <h1 style={titleStyle}>Shopping Cart</h1>
        <EmptyState
          icon={ShoppingBag}
          title="Your Cart is Empty"
          description="Discover our exquisite collection of luxury items"
          action={
            <Button onClick={() => navigate('/products')}>
              Continue Shopping
            </Button>
          }
        />
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Shopping Cart</h1>

      <div style={gridStyle}>
        {/* Cart Items */}
        <div style={cartItemsStyle}>
          {items.map((item) => (
            <div key={item.id} style={itemStyle}>
              <img src={item.image} alt={item.name} loading="lazy" style={imageStyle} />
              <div style={itemDetailsStyle}>
                <div style={itemNameStyle}>{item.name}</div>
                <div style={itemPriceStyle}>₹{item.price.toLocaleString()}</div>
              </div>
              <div style={quantityControlStyle}>
                <button
                  style={quantityButtonStyle}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                >
                  <Minus size={16} aria-hidden="true" />
                </button>
                <span style={{ padding: `0 ${theme.spacing.md}`, width: '40px', textAlign: 'center' }}>
                  {item.quantity}
                </span>
                <button
                  style={quantityButtonStyle}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                >
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
              <button
                onClick={() => removeItem(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: theme.colors.error,
                }}
                aria-label={`Remove ${item.name} from cart`}
              >
                <Trash2 size={20} aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={summaryStyle}>
          <Card style={summaryCardStyle}>
            <h3 style={{ color: theme.colors.navy, marginBottom: theme.spacing.lg }}>Order Summary</h3>
            <div style={summaryRowStyle}>
              <span>Subtotal:</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div style={summaryRowStyle}>
              <span>Tax (10%):</span>
              <span>₹{tax.toLocaleString()}</span>
            </div>
            <div style={summaryRowStyle}>
              <span>Shipping:</span>
              <span>₹{shipping}</span>
            </div>
            {promoApplied && (
              <div style={{ ...summaryRowStyle, color: theme.colors.success }}>
                <span>Promo Discount:</span>
                <span>-₹200</span>
              </div>
            )}
            <div style={totalRowStyle}>
              <span>Total:</span>
              <span>
                ₹
                {promoApplied
                  ? (total - 200).toLocaleString()
                  : total.toLocaleString()}
              </span>
            </div>
          </Card>

          <Card style={summaryCardStyle}>
            <h4 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Promo Code</h4>
            <input
              type="text"
              placeholder="Enter promo code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              style={promoInputStyle}
            />
            <Button fullWidth variant="secondary" onClick={handlePromoCode}>
              Apply Promo
            </Button>
            {promoApplied && (
              <div style={{ marginTop: theme.spacing.md, color: theme.colors.success }}>
                ✓ Promo code LUXURY20 applied!
              </div>
            )}
          </Card>

          <Button
            fullWidth
            size="lg"
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </Button>
          <Button
            fullWidth
            variant="secondary"
            onClick={() => navigate('/products')}
          >
            Continue Shopping
          </Button>
        </div>
      </div>

      {/* Suggested Products */}
      {suggestedProducts.length > 0 && (
        <div style={suggestedProductsStyle}>
          <h2 style={suggestedTitleStyle}>You Might Also Like</h2>
          <div style={suggestedGridStyle}>
            {suggestedProducts.map((product) => (
              <Card
                key={product.id}
                style={suggestedCardStyle}
                hoverable
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  style={suggestedImageStyle}
                />
                <h3 style={suggestedNameStyle}>{product.name}</h3>
                <div style={suggestedPriceStyle}>₹{product.price.toLocaleString()}</div>
                <Button
                  fullWidth
                  variant="secondary"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/product/${product.id}`);
                  }}
                >
                  View
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
