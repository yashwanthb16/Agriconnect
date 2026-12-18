import { Heart, MapPin, PackageCheck, ShoppingCart, Sprout, Star, User, X, Zap } from "lucide-react";
import { useCart } from "../../context/useCart";
import { usePlatform } from "../../context/usePlatform";
import SmartImage from "../common/SmartImage";
import "./Marketplace.css";

function ProductModal({ product, onClose, onBuyNow }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = usePlatform();

  if (!product) return null;
  const saved = isWishlisted(product.id);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close product details"
        >
          <X size={20} />
        </button>

        <div className="product-modal__media">
          <SmartImage
            src={product.image}
            alt={product.name}
            category={product.category}
            loading="eager"
          />
          <span className="badge badge-green product-modal__badge">
            {product.category} &bull; {product.subCategory}
          </span>
        </div>

        <div className="product-modal__content">
          <div className="product-modal__header">
            <div>
              <h3 id="product-modal-title">{product.name}</h3>
              {product.reviewCount > 0 && product.rating !== null && (
                <p className="product-modal__rating-line">
                  <Star size={15} fill="#F9A825" color="#F9A825" />
                  <strong>{product.rating}</strong> ({product.reviewCount} reviews)
                </p>
              )}
            </div>
            <p className="product-modal__price">
              &#8377;{Number(product.price).toLocaleString("en-IN")}{" "}
              <span>per {product.unit}</span>
            </p>
          </div>

          <p className="product-modal__desc">{product.description}</p>

          <div className="product-modal__facts">
            <div className="product-modal__fact">
              <User size={16} />
              <div>
                <span>Seller / Farmer</span>
                <strong>{product.seller} &bull; {product.farmName}</strong>
              </div>
            </div>
            <div className="product-modal__fact">
              <MapPin size={16} />
              <div>
                <span>Seller Location</span>
                <strong>{product.location}</strong>
              </div>
            </div>
            <div className="product-modal__fact">
              <PackageCheck size={16} />
              <div>
                <span>Stock &amp; Min Order</span>
                <strong>
                  {product.stockStatus} ({product.stock} {product.unit}s) &bull; Min {product.minOrder}
                </strong>
              </div>
            </div>
            <div className="product-modal__fact">
              <Sprout size={16} />
              <div>
                <span>Category Group</span>
                <strong>{product.subCategory}</strong>
              </div>
            </div>
          </div>

          {product.reviews && product.reviews.length > 0 && (
            <div className="product-modal__reviews">
              <h4>Buyer Reviews</h4>
              <ul>
                {product.reviews.map((rev, i) => (
                  <li key={`${rev.author}-${i}`}>
                    <div className="review-head">
                      <strong>{rev.author}</strong>
                      <span>
                        <Star size={12} fill="#F9A825" color="#F9A825" /> {rev.rating}/5
                      </span>
                    </div>
                    <p>{rev.comment}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-modal__footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={16} fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved" : "Wishlist"}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                addToCart(product);
                onClose();
              }}
            >
              <ShoppingCart size={16} />
              Add to Cart
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                if (onBuyNow) onBuyNow(product);
              }}
            >
              <Zap size={16} />
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;
