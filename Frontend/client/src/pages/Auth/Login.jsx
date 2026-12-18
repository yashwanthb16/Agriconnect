import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, Sprout } from "lucide-react";
import { useCart } from "../../context/useCart";
import "./Auth.css";

function Login() {
  const navigate = useNavigate();
  const { showToast } = useCart();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError("Please enter both your email/phone and password.");
      return;
    }
    setError("");
    showToast("Signed in successfully (frontend preview)");
    navigate("/");
  };

  return (
    <section className="auth-section">
      <div className="container auth-container">
        <div className="auth-card">
          <div className="auth-card__header">
            <span className="auth-card__icon" aria-hidden="true">
              <Sprout size={24} />
            </span>
            <h1>Welcome Back to AgriConnect</h1>
            <p>Sign in to manage produce listings, orders, and farm services.</p>
          </div>

          {error && (
            <div className="auth-alert" role="alert">
              {error}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <div className="auth-field">
              <label htmlFor="login-email">Email or Mobile Number</label>
              <div className="input-group">
                <Mail size={17} className="input-icon" />
                <input
                  id="login-email"
                  type="text"
                  className="form-input form-input--with-icon"
                  placeholder="farmer@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label htmlFor="login-password">Password</label>
              <div className="input-group auth-password-wrap">
                <Lock size={17} className="input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  className="form-input form-input--with-icon"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="auth-eye-btn"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg auth-submit">
              Login to Account
            </button>
          </form>

          <p className="auth-card__footer">
            New to AgriConnect? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
