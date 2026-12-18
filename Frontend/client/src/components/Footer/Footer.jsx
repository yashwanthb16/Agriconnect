import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, Sprout } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="footer-brand__logo">
            <span className="footer-brand__icon" aria-hidden="true">
              <Sprout size={20} />
            </span>
            <span className="footer-brand__name">AgriConnect</span>
          </Link>
          <p className="footer-brand__desc">
            A modern agricultural marketplace and service network built to help
            farmers trade directly, access machinery and storage, and explore
            supporting welfare programs.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-col__title">Platform</h4>
          <ul className="footer-col__list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/marketplace">Marketplace</Link></li>
            <li><Link to="/services">Agricultural Services</Link></li>
            <li><Link to="/schemes">Government Schemes</Link></li>
            <li><Link to="/wishlist">Saved Wishlist</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col__title">Rentals &amp; Account</h4>
          <ul className="footer-col__list">
            <li><Link to="/bookings">My Rentals &amp; Bookings</Link></li>
            <li><Link to="/provider-portal">Register Machinery / Service</Link></li>
            <li><Link to="/login">Farmer &amp; Buyer Login</Link></li>
            <li><Link to="/register">Create an Account</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-col__title">Contact Support</h4>
          <ul className="footer-contact__list">
            <li>
              <Mail size={16} />
              <span>support@agriconnect.example</span>
            </li>
            <li>
              <Phone size={16} />
              <span>+91 1800-000-2474 (Helpline Demo)</span>
            </li>
            <li>
              <MapPin size={16} />
              <span>AgriTech Hub, Pune, Maharashtra</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>&copy; {new Date().getFullYear()} AgriConnect. Empowering Farmers &amp; Buyers.</p>
          <p className="footer-bottom__note">
            Agricultural Marketplace &amp; Services Interface
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
