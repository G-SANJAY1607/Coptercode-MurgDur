import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card, Tabs } from '../components/common';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useUIStore } from '../store/uiStore';
import theme from '../styles/theme';
import { CheckCircle } from 'lucide-react';

export const Checkout = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, getTaxAmount, getTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const showToast = useUIStore((state) => state.showToast);
  
  const [formData, setFormData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: '',
    state: '',
    zipCode: '',
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [activeTab, setActiveTab] = useState('shipping');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
    showToast('Order placed successfully!', 'success', 5000);
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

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
  };

  const formSectionStyle = {
    background: 'white',
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    boxShadow: theme.shadow.md,
  };

  const summaryStyle = {
    background: 'white',
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    boxShadow: theme.shadow.md,
    height: 'fit-content',
  };

  const sectionTitleStyle = {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.md,
    borderBottom: `2px solid ${theme.colors.gold}`,
  };

  const gridTwoColStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: theme.spacing.md,
  };

  const orderItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderBottom: `1px solid ${theme.colors.gray[200]}`,
  };

  const orderItemImageStyle = {
    width: '60px',
    height: '60px',
    objectFit: 'cover',
    borderRadius: theme.radius.sm,
    marginRight: theme.spacing.md,
  };

  const summaryRowStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
    fontSize: theme.typography.fontSize.base,
  };

  const totalRowStyle = {
    ...summaryRowStyle,
    borderTop: `2px solid ${theme.colors.gray[200]}`,
    paddingTop: theme.spacing.md,
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.navy,
  };

  const successStyle = {
    textAlign: 'center',
    padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
    background: theme.colors.gray[50],
    borderRadius: theme.radius.lg,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: theme.spacing.lg,
  };

  const tabs = [
    {
      id: 'shipping',
      label: 'Shipping Address',
      content: (
        <div>
          <div style={gridTwoColStyle}>
            <Input
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
            <Input
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              required
            />
          </div>
          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            required
          />
          <div style={gridTwoColStyle}>
            <Input
              label="City"
              name="city"
              value={formData.city}
              onChange={handleInputChange}
              required
            />
            <Input
              label="State"
              name="state"
              value={formData.state}
              onChange={handleInputChange}
              required
            />
          </div>
          <Input
            label="ZIP Code"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleInputChange}
            required
          />
        </div>
      ),
    },
    {
      id: 'payment',
      label: 'Payment Details',
      content: (
        <div>
          <Input
            label="Cardholder Name"
            name="cardName"
            value={formData.cardName}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Card Number"
            name="cardNumber"
            value={formData.cardNumber}
            onChange={handleInputChange}
            placeholder="1234 5678 9012 3456"
            required
          />
          <div style={gridTwoColStyle}>
            <Input
              label="Expiry Date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleInputChange}
              placeholder="MM/YY"
              required
            />
            <Input
              label="CVV"
              name="cvv"
              value={formData.cvv}
              onChange={handleInputChange}
              placeholder="123"
              required
            />
          </div>
        </div>
      ),
    },
    {
      id: 'review',
      label: 'Review Order',
      content: (
        <div>
          <div style={{ background: theme.colors.gray[50], padding: theme.spacing.lg, borderRadius: theme.radius.md, marginBottom: theme.spacing.lg }}>
            <h4 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Shipping To:</h4>
            <p style={{ color: theme.colors.gray[700] }}>
              {formData.firstName} {formData.lastName}
              <br />
              {formData.address}
              <br />
              {formData.city}, {formData.state} {formData.zipCode}
            </p>
          </div>
          <div style={{ background: theme.colors.gray[50], padding: theme.spacing.lg, borderRadius: theme.radius.md }}>
            <h4 style={{ color: theme.colors.navy, marginBottom: theme.spacing.md }}>Payment Method:</h4>
            <p style={{ color: theme.colors.gray[700] }}>
              {formData.cardName}
              <br />
              Card ending in {formData.cardNumber.slice(-4)}
            </p>
          </div>
        </div>
      ),
    },
  ];

  const subtotal = getSubtotal();
  const tax = getTaxAmount();
  const total = getTotal();
  const shipping = 50;

  if (orderPlaced) {
    return (
      <div style={containerStyle}>
        <div style={successStyle}>
          <CheckCircle size={64} color={theme.colors.success} />
          <h2 style={{ color: theme.colors.navy, margin: 0 }}>Order Successfully Placed!</h2>
          <p style={{ color: theme.colors.gray[600], margin: 0 }}>
            Thank you for your purchase. Your order has been confirmed and will be shipped soon.
          </p>
          <p style={{ color: theme.colors.gray[500], fontSize: theme.typography.fontSize.sm }}>
            You will be redirected to home page in 3 seconds...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <h1 style={titleStyle}>Checkout</h1>

      <form onSubmit={handlePlaceOrder}>
        <div style={gridStyle}>
          {/* Checkout Form */}
          <div style={formSectionStyle}>
            <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
          </div>

          {/* Order Summary */}
          <div style={summaryStyle}>
            <h3 style={sectionTitleStyle}>Order Summary</h3>

            {/* Items */}
            <div style={{ marginBottom: theme.spacing.lg }}>
              {items.map((item) => (
                <div key={item.id} style={orderItemStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                    <img src={item.image} alt={item.name} style={orderItemImageStyle} />
                    <div>
                      <div style={{ fontWeight: theme.typography.fontWeight.semibold, color: theme.colors.navy }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: theme.typography.fontSize.sm, color: theme.colors.gray[600] }}>
                        Qty: {item.quantity}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontWeight: theme.typography.fontWeight.semibold }}>
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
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
            <div style={totalRowStyle}>
              <span>Total:</span>
              <span>₹{total.toLocaleString()}</span>
            </div>

            {/* Place Order Button */}
            <Button
              fullWidth
              size="lg"
              type="submit"
              style={{ marginTop: theme.spacing.lg }}
            >
              Place Order
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Checkout;
