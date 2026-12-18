import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../../context/useCart";
import SmartImage from "../common/SmartImage";
import "./CartDrawer.css";

function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    showToast,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div
      className="cart-backdrop"
      role="presentation"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-label="Shopping Cart"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cart-drawer__header">
          <div className="cart-drawer__title-wrap">
            <ShoppingBag size={20} />
            <h3>Your Produce Cart</h3>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <ShoppingBag size={26} />
              </div>
              <h4 className="empty-state__title">Your cart is empty</h4>
              <p className="empty-state__desc">
                Add fresh farm produce from the marketplace to review quantities
                and estimated order totals.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setIsCartOpen(false)}
              >
                Browse Produce
              </button>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.id} className="cart-item">
                  <SmartImage
                    src={item.image}
                    alt={item.name}
                    category={item.category}
                    className="cart-item__img"
                  />
                  <div className="cart-item__info">
                    <h4>{item.name}</h4>
                    <p className="cart-item__meta">
                      {item.farmer} &bull; {item.location}
                    </p>
                    <p className="cart-item__price">
                      &#8377;{item.price} / {item.unit}
                    </p>
                    <div className="cart-item__controls">
                      <div className="cart-qty">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-summary-row">
              <span>Estimated Subtotal</span>
              <strong>&#8377;{subtotal.toLocaleString("en-IN")}</strong>
            </div>
            <p className="cart-summary-note">
              Direct farmer inquiry &amp; transport coordination available at checkout.
            </p>
            <div className="cart-drawer__actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={clearCart}
              >
                Clear
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  showToast("Order inquiry prepared (frontend preview)");
                  setIsCartOpen(false);
                }}
              >
                Request Order Quote
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
