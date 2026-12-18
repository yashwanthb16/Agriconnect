import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Landmark } from "lucide-react";
import { GOVERNMENT_SCHEMES } from "../../data/schemesData";
import SchemeCard from "./SchemeCard";
import SchemeModal from "./SchemeModal";
import "./Schemes.css";

function SchemesSection({ showSectionLink = false }) {
  const [activeScheme, setActiveScheme] = useState(null);

  return (
    <section className="section section-tint" id="schemes">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-eyebrow">
              <Landmark size={15} />
              Farmer Welfare Directory
            </span>
            <h2 className="section-title">Agricultural Government Schemes</h2>
            <p className="section-subtitle">
              Discover major public agricultural programs for income support,
              crop insurance, soil health, and digital mandi access.
            </p>
          </div>

          {showSectionLink && (
            <Link to="/schemes" className="btn btn-secondary">
              View All Schemes
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        <div className="schemes-grid">
          {GOVERNMENT_SCHEMES.map((scheme) => (
            <SchemeCard
              key={scheme.id}
              scheme={scheme}
              onLearnMore={setActiveScheme}
            />
          ))}
        </div>
      </div>

      <SchemeModal
        scheme={activeScheme}
        onClose={() => setActiveScheme(null)}
      />
    </section>
  );
}

export default SchemesSection;
