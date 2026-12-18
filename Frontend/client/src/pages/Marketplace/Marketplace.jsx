import { Sprout } from "lucide-react";
import MarketplaceSection from "../../components/Marketplace/MarketplaceSection";
import "../Home/Home.css";

function Marketplace() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">
            <Sprout size={16} />
            Direct-to-Buyer Catalog
          </span>
          <h1 className="page-banner__title">Agricultural Marketplace</h1>
          <p className="page-banner__subtitle">
            Discover fresh vegetables, grains, orchard fruits, spices, and
            natural farm products directly from registered growers.
          </p>
        </div>
      </section>

      <MarketplaceSection
        title="All Available Farm Produce"
        subtitle="Filter by crop category, search by farmer or district, and add batches to your order cart."
      />
    </>
  );
}

export default Marketplace;
