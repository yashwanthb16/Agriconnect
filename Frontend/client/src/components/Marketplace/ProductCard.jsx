import { Eye, Heart, MapPin, PackageCheck, ShoppingCart, Star, User, Zap } from "lucide-react";
import { useCart } from "../../context/useCart";
import { usePlatform } from "../../context/usePlatform";
import SmartImage from "../common/SmartImage";
import "./Marketplace.css";

function ProductCard({ product, onViewDetails, onBuyNow }) {
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = usePlatform();
  const saved = isWishlisted(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <SmartImage
          src={product.image}
          alt={product.name}
          category={product.category}
          className="product-card__img"
          loading="lazy"
        />
        <span className="product-card__category">{product.category}</span>
        <button
          type="button"
          className={`product-card__wishlist ${saved ? "product-card__wishlist--active" : ""}`}
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        >
          <Heart size={16} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="product-card__body">
        <div className="product-card__subrow">
          <span className="product-card__subcat">{product.subCategory}</span>
          {product.reviewCount > 0 && product.rating !== null ? (
            <span className="product-card__rating" title={`${product.reviewCount} verified buyer reviews`}>
              <Star size={13} fill="#F9A825" color="#F9A825" />
              {product.rating} ({product.reviewCount})
            </span>
          ) : (
            <span className="product-card__no-rating">No reviews yet</span>
          )}
        </div>

        <div className="product-card__head">
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__price">
            &#8377;{Number(product.price).toLocaleString("en-IN")}
            <span>/{product.unit}</span>
          </p>
        </div>

        <div className="product-card__meta">
          <span className="product-card__meta-item">
            <User size={14} />
            {product.seller}
          </span>
          <span className="product-card__meta-item">
            <MapPin size={14} />
            {product.location}
          </span>
          <span
            className={`product-card__stock ${
              product.stock <= 10 ? "product-card__stock--low" : ""
            }`}
          >
            <PackageCheck size={14} />
            {product.stockStatus} ({product.stock} {product.unit}s)
          </span>
        </div>

        <div className="product-card__actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onViewDetails(product)}
          >
            <Eye size={14} />
            Details
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={14} />
            Add
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm product-card__buy-btn"
            onClick={() => onBuyNow(product)}
          >
            <Zap size={14} />
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
