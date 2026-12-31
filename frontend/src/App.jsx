import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingCartBar from './components/cart/FloatingCartBar';
import CartDrawer from './components/cart/CartDrawer';
import FilterModal from './components/home/FilterModal';
import CouponModal from './components/cart/CouponModal';
import AddressModal from './components/cart/AddressModal';
import ConflictModal from './components/cart/ConflictModal';
import AuthModal from './components/auth/AuthModal';
import ToastNotification from './components/common/ToastNotification';
import HomePage from './pages/HomePage';
import RestaurantDetailPage from './pages/RestaurantDetailPage';
import OrdersPage from './pages/OrdersPage';
import FavoritesPage from './pages/FavoritesPage';

function AppShell() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/restaurant/:id" element={<RestaurantDetailPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />

      {/* Global Overlays, Drawers & Notifications */}
      <FloatingCartBar />
      <CartDrawer />
      <FilterModal />
      <CouponModal />
      <AddressModal />
      <ConflictModal />
      <AuthModal />
      <ToastNotification />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <CartProvider>
          <AppShell />
        </CartProvider>
      </AppProvider>
    </BrowserRouter>
  );
}
