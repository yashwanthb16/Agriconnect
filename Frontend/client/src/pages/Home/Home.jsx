import { Link } from "react-router-dom";
import { ArrowRight, Package, Sprout, Tractor, Truck, Users } from "lucide-react";
import Hero from "../../components/Hero/Hero";
import StatCard from "../../components/StatCard/StatCard";
import MarketplaceSection from "../../components/Marketplace/MarketplaceSection";
import ServicesSection from "../../components/Services/ServicesSection";
import SchemesSection from "../../components/Schemes/SchemesSection";
import "./Home.css";

function Home() {
  return (
    <>
      <Hero />

      <section className="stats-section" aria-label="Platform Overview Statistics">
        <div className="container">
          <div className="stats-container">
            <StatCard
              title="Registered Farmers"
              value="12,458+"
              icon={Users}
              hint="Growers &amp; FPO collectives"
            />
            <StatCard
              title="Products Listed"
              value="8,932+"
              icon={Package}
              hint="Grains, produce &amp; spices"
            />
            <StatCard
              title="Machines Available"
              value="1,245+"
              icon={Tractor}
              hint="Tractors &amp; field implements"
            />
            <StatCard
              title="Agricultural Services"
              value="568+"
              icon={Truck}
              hint="Storage, transport &amp; support"
            />
          </div>
          <p className="stats-footnote">
            Sample platform overview figures shown for demonstration purposes.
          </p>
        </div>
      </section>

      <MarketplaceSection limit={4} showSectionLink />

      <ServicesSection limit={6} showSectionLink />

      <SchemesSection showSectionLink />

      <section className="section section-white cta-section">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-banner__content">
              <span className="cta-banner__badge">
                <Sprout size={15} />
                Join AgriConnect
              </span>
              <h2>Grow Smarter &amp; Trade Directly with Confidence</h2>
              <p>
                Whether you are listing fresh harvest batches, sourcing produce
                in bulk, or booking regional farm machinery, AgriConnect keeps
                everything simple and transparent.
              </p>
            </div>
            <div className="cta-banner__actions">
              <Link to="/register" className="btn btn-lime btn-lg">
                Create Free Account
                <ArrowRight size={17} />
              </Link>
              <Link to="/marketplace" className="btn btn-outline-light btn-lg">
                Browse Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
