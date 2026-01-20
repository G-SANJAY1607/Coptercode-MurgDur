import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useUIStore } from '../../store/uiStore';
import { useCartStore } from '../../store/cartStore';
import { Button } from '../common/Button';
import theme from '../../styles/theme';

export const CartSidebar = () => {
  const cartOpen = useUIStore((state) => state.cartOpen);
  const toggleCart = useUIStore((state) => state.toggleCart);
  const { items, removeItem, updateQuantity, getSubtotal, getTaxAmount, getTotal } = useCartStore();

  const sidebarStyle = {
    position: 'fixed',
    right: 0,
    top: 0,
    height: '100vh',
    width: '380px',
    background: 'white',
    boxShadow: theme.shadow['2xl'],
    transform: cartOpen ? 'translateX(0)' : 'translateX(100%)',
    transition: theme.transition.slow,
    zIndex: 999,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  };

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: cartOpen ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0)',
    display: cartOpen ? 'block' : 'none',
    zIndex: 998,
    transition: theme.transition.slow,
  };

  const headerStyle = {
    padding: theme.spacing.lg,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const contentStyle = {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.lg,
  };

  const itemStyle = {
    display: 'flex',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.lg,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
  };

  const imageStyle = {
    width: '80px',
    height: '80px',
    objectFit: 'cover',
    borderRadius: theme.radius.md,
  };

  const itemInfoStyle = {
    flex: 1,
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
    marginBottom: theme.spacing.md,
  };

  const quantityControlStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  };

  const quantityButtonStyle = {
    background: theme.colors.gray[200],
    border: 'none',
    width: '32px',
    height: '32px',
    borderRadius: theme.radius.sm,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: theme.transition.fast,
  };

  const footerStyle = {
    borderTop: `1px solid ${theme.colors.gray[200]}`,
    padding: theme.spacing.lg,
  };

  const summaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.fontSize.base,
  };

  const totalStyle = {
    ...summaryRowStyle,
    borderTop: `1px solid ${theme.colors.gray[200]}`,
    paddingTop: theme.spacing.md,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
  };

  const emptyStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    textAlign: 'center',
    color: theme.colors.gray[500],
  };

  const subtotal = getSubtotal();
  const tax = getTaxAmount();
  const total = getTotal();

  return (
    <>
      <div style={overlayStyle} onClick={toggleCart} />
      <aside style={sidebarStyle}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0, color: theme.colors.navy }}>Shopping Cart</h3>
          <button
            onClick={toggleCart}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: theme.colors.gray[400],
            }}
          >
            ×
          </button>
        </div>

        <div style={contentStyle}>
          {items.length === 0 ? (
            <div style={emptyStyle}>
              <p style={{ marginBottom: theme.spacing.lg }}>Your cart is empty</p>
              <Link to="/products">
                <Button>Continue Shopping</Button>
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} style={itemStyle}>
                <img src={item.image} alt={item.name} loading="lazy" style={imageStyle} />
                <div style={itemInfoStyle}>
                  <div style={itemNameStyle}>{item.name}</div>
                  <div style={itemPriceStyle}>₹{item.price.toLocaleString()}</div>
                  <div style={quantityControlStyle}>
                    <button
                      style={quantityButtonStyle}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      onMouseEnter={(e) => (e.target.style.background = theme.colors.gray[300])}
                      onMouseLeave={(e) => (e.target.style.background = theme.colors.gray[200])}
                      aria-label={`Decrease quantity of ${item.name}`}
                    >
                      <Minus size={16} aria-hidden="true" />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      style={quantityButtonStyle}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      onMouseEnter={(e) => (e.target.style.background = theme.colors.gray[300])}
                      onMouseLeave={(e) => (e.target.style.background = theme.colors.gray[200])}
                      aria-label={`Increase quantity of ${item.name}`}
                    >
                      <Plus size={16} aria-hidden="true" />
                    </button>
                  </div>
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
                  <Trash2 size={18} aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={footerStyle}>
            <div style={summaryRowStyle}>
              <span>Subtotal:</span>
              <span>${subtotal.toLocaleString()}</span>
            </div>
            <div style={summaryRowStyle}>
              <span>Tax (10%):</span>
              <span>${tax.toLocaleString()}</span>
            </div>
            <div style={summaryRowStyle}>
              <span>Shipping:</span>
              <span>$50</span>
            </div>
            <div style={totalStyle}>
              <span>Total:</span>
              <span>${total.toLocaleString()}</span>
            </div>
            <Link to="/checkout">
              <Button fullWidth onClick={toggleCart}>
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;
