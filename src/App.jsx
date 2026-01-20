import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header, Footer, CartSidebar, Sidebar } from './components/layout';
import { Toast } from './components/common/Toast';
import { useUIStore } from './store/uiStore';
import {
  Home,
  Products,
  ProductDetails,
  Cart,
  Checkout,
  UserProfile,
  SearchResults,
  Login,
  Register,
} from './pages';
import theme from './styles/theme';
import './styles/global.css';

function App() {
  const toast = useUIStore((state) => state.toast);
  const clearToast = useUIStore((state) => state.clearToast);

  const appStyle = {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    background: theme.colors.gray[50],
  };

  const mainStyle = {
    flex: 1,
  };

  return (
    <Router>
      <div style={appStyle}>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Header />
        <Sidebar />
        <CartSidebar />

        <main id="main-content" style={mainStyle}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:productId" element={<ProductDetails />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />

            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<UserProfile />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={clearToast}
          />
        )}
      </div>
    </Router>
  );
}

export default App;
