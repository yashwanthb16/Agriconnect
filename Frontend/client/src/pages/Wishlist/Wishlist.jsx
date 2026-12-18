import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";
import { usePlatform } from "../../context/usePlatform";
import ProductCard from "../../components/Marketplace/ProductCard";
import ProductModal from "../../components/Marketplace/ProductModal";
import BuyNowModal from "../../components/Marketplace/BuyNowModal";
import "../Home/Home.css";

function Wishlist() {
  const { wishlistProducts } = usePlatform();
  const [activeProduct, setActiveProduct] = useState(null);
  const [buyNowProduct, setBuyNowProduct] = useState(null);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">
            <Heart size={16} />
            Saved Agricultural Items
          </span>
          <h1 className="page-banner__title">Your Wishlist ({wishlistProducts.length})</h1>
          <p className="page-banner__subtitle">
            Keep track of seeds, fertilizers, farming equipment, and produce
            batches you plan to purchase.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          {wishlistProducts.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <Heart size={26} />
              </div>
              <h2 className="empty-state__title">Your wishlist is empty</h2>
              <p className="empty-state__desc">
                Tap the heart icon on any product in the marketplace to save it
                here for quick comparison and checkout.
              </p>
              <Link to="/marketplace" className="btn btn-primary">
                <ShoppingBag size={16} />
                Explore Marketplace
              </Link>
            </div>
          ) : (
            <div className="marketplace-grid">
              {wishlistProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={setActiveProduct}
                  onBuyNow={setBuyNowProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onBuyNow={setBuyNowProduct}
      />

      <BuyNowModal
        product={buyNowProduct}
        onClose={() => setBuyNowProduct(null)}
      />
    </>
  );
}

export default Wishlist;
