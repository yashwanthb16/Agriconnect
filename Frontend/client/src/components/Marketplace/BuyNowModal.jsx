import { useState } from "react";
import { CheckCircle2, MapPin, ShieldCheck, X } from "lucide-react";
import { useCart } from "../../context/useCart";
import { formatINR } from "../../utils/pricing";
import "./Marketplace.css";

function BuyNowModal({ product, onClose }) {
  const { showToast } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [error, setError] = useState("");

  if (!product) return null;

  const safeQty = Math.max(1, Number(quantity) || 1);
  const subtotal = safeQty * Number(product.price || 0);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!buyerName.trim() || !deliveryAddress.trim()) {
      setError("Please enter your full name and delivery location.");
      return;
    }
    setError("");
    showToast(
      `Order placed for ${safeQty} ${product.unit}(s) of "${product.name}" (${formatINR(subtotal)})`
    );
    onClose();
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card buy-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close express checkout"
        >
          <X size={20} />
        </button>

        <div className="buy-modal__header">
          <span className="badge badge-green">Express Direct Purchase</span>
          <h3 id="buy-modal-title">{product.name}</h3>
          <p>
            Sold by <strong>{product.seller}</strong> ({product.location}) &bull;{" "}
            {formatINR(product.price)}/{product.unit}
          </p>
        </div>

        {error && (
          <div className="auth-alert" role="alert">
            {error}
          </div>
        )}

        <form className="buy-modal__form" onSubmit={handleConfirm}>
          <div className="buy-modal__row">
            <div className="auth-field">
              <label htmlFor="buy-qty">Quantity ({product.unit}s)</label>
              <input
                id="buy-qty"
                type="number"
                min={1}
                max={product.stock || 999}
                className="form-input"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label htmlFor="buy-payment">Payment Option</label>
              <select
                id="buy-payment"
                className="form-select"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="Cash on Delivery">Cash on Delivery</option>
                <option value="UPI / Direct Bank">UPI / Direct Bank</option>
                <option value="Mandi Settlement">Mandi Settlement</option>
              </select>
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="buy-name">Buyer Name</label>
            <input
              id="buy-name"
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={buyerName}
              onChange={(e) => setBuyerName(e.target.value)}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="buy-address">Delivery / Pickup Location</label>
            <div className="input-group">
              <MapPin size={16} className="input-icon" />
              <input
                id="buy-address"
                type="text"
                className="form-input form-input--with-icon"
                placeholder="Village, Taluka, District, State"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="price-breakdown-box">
            <div className="price-breakdown-row">
              <span>Unit Price</span>
              <span>{formatINR(product.price)} / {product.unit}</span>
            </div>
            <div className="price-breakdown-row">
              <span>Quantity</span>
              <span>{safeQty} {product.unit}{safeQty > 1 ? "s" : ""}</span>
            </div>
            <div className="price-breakdown-total">
              <span>Total Payable</span>
              <strong>{formatINR(subtotal)}</strong>
            </div>
          </div>

          <div className="buy-modal__trust">
            <ShieldCheck size={16} />
            <span>Direct farm-to-buyer order confirmation (demo checkout).</span>
          </div>

          <div className="product-modal__footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <CheckCircle2 size={16} />
              Confirm Order ({formatINR(subtotal)})
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BuyNowModal;
