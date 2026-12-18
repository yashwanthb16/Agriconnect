import { useState } from "react";
import { ImagePlus, Sprout, X } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../../data/marketplaceData";
import { CATEGORY_FALLBACKS } from "../../data/imageRegistry";
import { usePlatform } from "../../context/usePlatform";
import "./Marketplace.css";

function SellProduceModal({ isOpen, onClose }) {
  const { addProductListing } = usePlatform();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Agricultural Products");
  const [subCategory, setSubCategory] = useState("Vegetables");
  const [price, setPrice] = useState("");
  const [unit, setUnit] = useState("kg");
  const [stock, setStock] = useState("50");
  const [seller, setSeller] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [uploadedImage, setUploadedImage] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setUploadedImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price || !seller.trim() || !location.trim()) {
      setError("Please fill in product name, price, seller name, and location.");
      return;
    }

    addProductListing({
      name: name.trim(),
      category,
      subCategory: subCategory.trim() || category,
      price: Number(price),
      unit,
      stock: Number(stock) || 25,
      seller: seller.trim(),
      farmName: `${seller.trim()}'s Farm`,
      location: location.trim(),
      image: uploadedImage || CATEGORY_FALLBACKS[category] || "/assets/fallbacks/crops.svg",
      minOrder: unit === "piece" ? "1 piece" : `5 ${unit}`,
      description:
        description.trim() ||
        `Freshly listed ${name.trim()} available directly from ${seller.trim()} in ${location.trim()}.`,
    });

    setName("");
    setPrice("");
    setDescription("");
    setUploadedImage("");
    setError("");
    onClose();
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card buy-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sell-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close sell produce form"
        >
          <X size={20} />
        </button>

        <div className="buy-modal__header">
          <span className="badge badge-green">
            <Sprout size={14} /> Farmer Direct Listing
          </span>
          <h3 id="sell-modal-title">Sell Your Agricultural Product</h3>
          <p>Publish your harvest, seeds, or farm equipment directly to buyers.</p>
        </div>

        {error && (
          <div className="auth-alert" role="alert">
            {error}
          </div>
        )}

        <form className="buy-modal__form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="sell-name">Product Title</label>
            <input
              id="sell-name"
              type="text"
              className="form-input"
              placeholder="e.g. Organic Nashik Pomegranates"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="buy-modal__row">
            <div className="auth-field">
              <label htmlFor="sell-category">Category</label>
              <select
                id="sell-category"
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {PRODUCT_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="auth-field">
              <label htmlFor="sell-subcat">Product Type</label>
              <input
                id="sell-subcat"
                type="text"
                className="form-input"
                placeholder="e.g. Fruits, Rice, Paddy Seeds"
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
              />
            </div>
          </div>

          <div className="buy-modal__row buy-modal__row--3">
            <div className="auth-field">
              <label htmlFor="sell-price">Price (&#8377;)</label>
              <input
                id="sell-price"
                type="number"
                min={1}
                className="form-input"
                placeholder="65"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="sell-unit">Unit</label>
              <select
                id="sell-unit"
                className="form-select"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option value="kg">per kg</option>
                <option value="bag">per bag</option>
                <option value="litre">per litre</option>
                <option value="piece">per piece</option>
              </select>
            </div>

            <div className="auth-field">
              <label htmlFor="sell-stock">Stock Available</label>
              <input
                id="sell-stock"
                type="number"
                min={1}
                className="form-input"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
          </div>

          <div className="buy-modal__row">
            <div className="auth-field">
              <label htmlFor="sell-seller">Farmer / Seller Name</label>
              <input
                id="sell-seller"
                type="text"
                className="form-input"
                placeholder="Your full name"
                value={seller}
                onChange={(e) => setSeller(e.target.value)}
                required
              />
            </div>

            <div className="auth-field">
              <label htmlFor="sell-location">Location</label>
              <input
                id="sell-location"
                type="text"
                className="form-input"
                placeholder="District, State"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="sell-photo">Product Photo (Optional)</label>
            <label htmlFor="sell-photo" className="btn btn-secondary btn-sm">
              <ImagePlus size={15} />
              {uploadedImage ? "Change Photo" : "Upload Product Photo"}
              <input
                id="sell-photo"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                hidden
              />
            </label>
          </div>

          <div className="auth-field">
            <label htmlFor="sell-desc">Description</label>
            <textarea
              id="sell-desc"
              rows={2}
              className="form-textarea"
              placeholder="Harvest quality, grade, minimum order details..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="product-modal__footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SellProduceModal;
