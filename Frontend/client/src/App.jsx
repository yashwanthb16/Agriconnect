import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { CartProvider } from "./context/CartContext";
import { useCart } from "./context/useCart";
import { PlatformProvider } from "./context/PlatformContext";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import CartDrawer from "./components/CartDrawer/CartDrawer";
import Home from "./pages/Home/Home";
import Marketplace from "./pages/Marketplace/Marketplace";
import Services from "./pages/Services/Services";
import ServiceDetails from "./pages/Services/ServiceDetails";
import Schemes from "./pages/Schemes/Schemes";
import Wishlist from "./pages/Wishlist/Wishlist";
import Bookings from "./pages/Bookings/Bookings";
import ProviderPortal from "./pages/ProviderPortal/ProviderPortal";
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function ToastBanner() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className="toast-banner" role="status" aria-live="polite">
      <CheckCircle2 size={18} />
      <span>{toast}</span>
    </div>
  );
}

function AppShell() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetails />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/my-rentals" element={<Bookings />} />
          <Route path="/provider-portal" element={<ProviderPortal />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <ToastBanner />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <PlatformProvider>
        <AppShell />
      </PlatformProvider>
    </CartProvider>
  );
}

export default App;
