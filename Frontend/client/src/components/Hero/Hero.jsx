import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Leaf, ShieldCheck, Sprout, Tractor } from "lucide-react";
import { HOME_IMAGES } from "../../data/imageRegistry";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-media" aria-hidden="true">
        <img
          src={HOME_IMAGES.heroFarm}
          alt=""
          className="hero-media__img"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="hero-media__overlay" />
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <Sprout size={16} />
            Direct Farm-to-Market Ecosystem
          </span>

          <h1 className="hero-title">
            Empowering Farmers, Connecting Opportunities
          </h1>

          <p className="hero-subtitle">
            AgriConnect unites local growers, direct produce buyers, machinery
            rentals, cold storage, and agricultural schemes in one reliable,
            farmer-first digital platform.
          </p>

          <div className="hero-actions">
            <Link to="/marketplace" className="btn btn-lime btn-lg">
              Explore Marketplace
              <ArrowRight size={18} />
            </Link>
            <Link to="/register" className="btn btn-outline-light btn-lg">
              Get Started
            </Link>
          </div>

          <div className="hero-highlights">
            <span className="hero-highlight-item">
              <CheckCircle2 size={16} />
              Direct farm-gate sourcing
            </span>
            <span className="hero-highlight-item">
              <CheckCircle2 size={16} />
              Equipment &amp; cold storage access
            </span>
            <span className="hero-highlight-item">
              <CheckCircle2 size={16} />
              Government scheme guidance
            </span>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Platform highlights">
          <div className="hero-panel__header">
            <span className="hero-panel__icon">
              <Leaf size={20} />
            </span>
            <div>
              <p className="hero-panel__kicker">Built for Rural Growth</p>
              <h2 className="hero-panel__title">One Platform, Every Harvest Need</h2>
            </div>
          </div>

          <ul className="hero-panel__list">
            <li className="hero-panel__row">
              <span className="hero-panel__row-icon">
                <Sprout size={18} />
              </span>
              <div>
                <strong>Direct Produce Trade</strong>
                <p>Connect farmers directly with verified wholesale and retail buyers.</p>
              </div>
            </li>
            <li className="hero-panel__row">
              <span className="hero-panel__row-icon">
                <Tractor size={18} />
              </span>
              <div>
                <strong>On-Demand Farm Services</strong>
                <p>Reserve tractors, harvesting tools, cold storage, and transport.</p>
              </div>
            </li>
            <li className="hero-panel__row">
              <span className="hero-panel__row-icon">
                <ShieldCheck size={18} />
              </span>
              <div>
                <strong>Scheme &amp; Crop Support</strong>
                <p>Browse official agricultural welfare and crop insurance programs.</p>
              </div>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
