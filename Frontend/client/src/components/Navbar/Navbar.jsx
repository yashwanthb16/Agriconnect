import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Heart, Menu, ShoppingCart, Sprout, X } from "lucide-react";
import { useCart } from "../../context/useCart";
import { usePlatform } from "../../context/usePlatform";
import "./Navbar.css";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Marketplace", to: "/marketplace" },
  { label: "Services", to: "/services" },
  { label: "My Rentals", to: "/bookings" },
  { label: "Provider Hub", to: "/provider-portal" },
  { label: "Schemes", to: "/schemes" },
];

function Navbar() {
  const [openPath, setOpenPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlistIds } = usePlatform();
  const location = useLocation();
  const mobileOpen = openPath === location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleMobile = () => {
    setOpenPath((prev) => (prev === location.pathname ? null : location.pathname));
  };

  return (
    <header className={`navbar-wrapper ${scrolled ? "navbar-wrapper--scrolled" : ""}`}>
      <div className="container navbar">
        <Link to="/" className="navbar__brand" aria-label="AgriConnect Home">
          <span className="navbar__logo-mark" aria-hidden="true">
            <Sprout size={22} strokeWidth={2.2} />
          </span>
          <span className="navbar__brand-text">
            <span className="navbar__brand-name">AgriConnect</span>
            <span className="navbar__brand-tag">Farm &amp; Market</span>
          </span>
        </Link>

        <nav className="navbar__nav" aria-label="Primary Navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? "navbar__link--active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <Link
            to="/wishlist"
            className="navbar__cart-btn"
            aria-label={`Open wishlist with ${wishlistIds.length} saved items`}
          >
            <Heart size={19} />
            {wishlistIds.length > 0 && (
              <span className="navbar__cart-badge">{wishlistIds.length}</span>
            )}
          </Link>

          <button
            type="button"
            className="navbar__cart-btn"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open shopping cart with ${totalItems} items`}
          >
            <ShoppingCart size={19} />
            {totalItems > 0 && (
              <span className="navbar__cart-badge">{totalItems}</span>
            )}
          </button>

          <Link to="/login" className="btn btn-secondary btn-sm navbar__auth-btn">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm navbar__auth-btn">
            Register
          </Link>

          <button
            type="button"
            className="navbar__menu-toggle"
            onClick={toggleMobile}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <ul className="navbar__mobile-links">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `navbar__mobile-link ${isActive ? "navbar__mobile-link--active" : ""}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `navbar__mobile-link ${isActive ? "navbar__mobile-link--active" : ""}`
                }
              >
                Wishlist ({wishlistIds.length})
              </NavLink>
            </li>
          </ul>
          <div className="navbar__mobile-actions">
            <Link to="/login" className="btn btn-secondary">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
