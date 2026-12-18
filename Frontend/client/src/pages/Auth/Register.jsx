import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lock, Mail, MapPin, Sprout, User } from "lucide-react";
import { useCart } from "../../context/useCart";
import "./Auth.css";

const ROLES = [
  { id: "farmer", label: "Farmer / Producer" },
  { id: "buyer", label: "Produce Buyer" },
  { id: "provider", label: "Service Provider" },
];

function Register() {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const [role, setRole] = useState("farmer");
  const [fullName, setFullName] = useState("");
  const [location, setLocation] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !location.trim() || !email.trim() || password.length < 6) {
      setError("Please fill all fields and use a password of at least 6 characters.");
      return;
    }
    setError("");
    showToast(`Account registered as ${role} (frontend preview)`);
    navigate("/marketplace");
  };

  return (
    <section className="auth-section">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-card__header">
            <span className="auth-card__icon" aria-hidden="true">
              <Sprout size={24} />
            </span>
            <h1>Create Your AgriConnect Account</h1>
            <p>Join farmers, buyers, and agricultural service providers.</p>
          </div>

          {error && (
            <div className="auth-alert" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label>I am joining as</label>
              <div className="auth-role-grid" role="radiogroup" aria-label="Account role">
                {ROLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={role === item.id}
                    className={`auth-role-btn ${
                      role === item.id ? "auth-role-btn--active" : ""
                    }`}
                    onClick={() => setRole(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-name">Full Name</label>
              <div className="input-group">
                <User size={17} className="input-icon" />
                <input
                  id="reg-name"
                  type="text"
                  className="form-input form-input--with-icon"
                  placeholder="Ramesh Patel"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-location">District &amp; State</label>
              <div className="input-group">
                <MapPin size={17} className="input-icon" />
                <input
                  id="reg-location"
                  type="text"
                  className="form-input form-input--with-icon"
                  placeholder="Nashik, Maharashtra"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-email">Email or Mobile Number</label>
              <div className="input-group">
                <Mail size={17} className="input-icon" />
                <input
                  id="reg-email"
                  type="text"
                  className="form-input form-input--with-icon"
                  placeholder="ramesh@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="reg-password">Password</label>
              <div className="input-group">
                <Lock size={17} className="input-icon" />
                <input
                  id="reg-password"
                  type="password"
                  className="form-input form-input--with-icon"
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit">
              Create Account
            </button>
          </form>

          <p className="auth-card__footer">
            Already registered? <Link to="/login">Sign in here</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Register;
