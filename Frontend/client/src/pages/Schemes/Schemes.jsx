import { useMemo, useState } from "react";
import { Landmark, Search } from "lucide-react";
import { GOVERNMENT_SCHEMES } from "../../data/schemesData";
import SchemeCard from "../../components/Schemes/SchemeCard";
import SchemeModal from "../../components/Schemes/SchemeModal";
import "../Home/Home.css";

function Schemes() {
  const [query, setQuery] = useState("");
  const [activeScheme, setActiveScheme] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GOVERNMENT_SCHEMES;
    return GOVERNMENT_SCHEMES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q) ||
        s.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">
            <Landmark size={16} />
            Public Welfare Programs
          </span>
          <h1 className="page-banner__title">Government Schemes</h1>
          <p className="page-banner__subtitle">
            Review key agricultural support schemes and navigate directly to
            official government portals for verified eligibility and enrollment.
          </p>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="marketplace-toolbar">
            <div className="marketplace-search">
              <div className="input-group">
                <Search size={18} className="input-icon" />
                <input
                  type="search"
                  className="form-input form-input--with-icon"
                  placeholder="Search schemes by name or focus area..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search government schemes"
                />
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <Landmark size={26} />
              </div>
              <h3 className="empty-state__title">No matching schemes found</h3>
              <p className="empty-state__desc">
                Try another keyword or clear your search to view all listed
                agricultural schemes.
              </p>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setQuery("")}
              >
                Show All Schemes
              </button>
            </div>
          ) : (
            <div className="schemes-grid">
              {filtered.map((scheme) => (
                <SchemeCard
                  key={scheme.id}
                  scheme={scheme}
                  onLearnMore={setActiveScheme}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <SchemeModal
        scheme={activeScheme}
        onClose={() => setActiveScheme(null)}
      />
    </>
  );
}

export default Schemes;
