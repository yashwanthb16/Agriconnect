import { useState } from "react";
import { CheckCircle2, ImagePlus, PlusCircle, Settings, Tractor, XCircle } from "lucide-react";
import { SERVICE_CATEGORIES } from "../../data/servicesData";
import { CATEGORY_FALLBACKS } from "../../data/imageRegistry";
import { usePlatform } from "../../context/usePlatform";
import { formatINR } from "../../utils/pricing";
import "../Home/Home.css";
import "./ProviderPortal.css";

const PRESET_IMAGES = [
  { label: "Machinery Category Card", value: CATEGORY_FALLBACKS["Tractor and Machinery Rental"] },
  { label: "Irrigation Category Card", value: CATEGORY_FALLBACKS["Irrigation Services"] },
  { label: "Land Preparation Card", value: CATEGORY_FALLBACKS["Land Preparation Services"] },
  { label: "Harvesting Category Card", value: CATEGORY_FALLBACKS["Harvesting Services"] },
  { label: "Transportation Category Card", value: CATEGORY_FALLBACKS["Transportation Services"] },
  { label: "Other Services Card", value: CATEGORY_FALLBACKS["Other Farmer Services"] },
];

function ProviderPortal() {
  const {
    allServices,
    addServiceListing,
    updateServiceListing,
    toggleServiceAvailability,
    bookings,
    updateBookingStatus,
  } = usePlatform();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("Tractor and Machinery Rental");
  const [machineryType, setMachineryType] = useState("Tractor");
  const [providerName, setProviderName] = useState("");
  const [providerPhone, setProviderPhone] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("700");
  const [billingUnit, setBillingUnit] = useState("hour");
  const [minDuration, setMinDuration] = useState("2");
  const [transportCharge, setTransportCharge] = useState("250");
  const [description, setDescription] = useState("");
  const [imagePreview, setImagePreview] = useState(PRESET_IMAGES[0].value);
  const [error, setError] = useState("");

  const [editingPriceId, setEditingPriceId] = useState(null);
  const [editedPrice, setEditedPrice] = useState("");

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !providerName.trim() || !location.trim() || !price) {
      setError("Please fill in service name, provider name, location, and rental rate.");
      return;
    }
    setError("");
    addServiceListing({
      name: name.trim(),
      category,
      machineryType: machineryType.trim() || "Machinery",
      providerName: providerName.trim(),
      ownerName: providerName.trim(),
      providerPhone: providerPhone.trim() || "+91 98000-11223",
      location: location.trim(),
      price: Number(price),
      billingUnit,
      minDuration: Math.max(1, Number(minDuration) || 1),
      transportCharge: Math.max(0, Number(transportCharge) || 0),
      availability: "Available",
      image: imagePreview,
      shortDescription:
        description.trim() ||
        `${name.trim()} offered by ${providerName.trim()} in ${location.trim()}.`,
    });

    setName("");
    setDescription("");
  };

  const managedServices = allServices.slice(0, 10);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">
            <Tractor size={16} />
            Service Provider &amp; Machinery Owner Hub
          </span>
          <h1 className="page-banner__title">Provider Registration &amp; Management</h1>
          <p className="page-banner__subtitle">
            List your tractors, harvesters, irrigation, or farm services, set
            your own hourly/daily/acre rates, manage availability, and respond
            to farmer booking requests.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container provider-grid">
          <div className="provider-card">
            <div className="provider-card__head">
              <PlusCircle size={20} />
              <h2>Register New Machinery or Service</h2>
            </div>

            {error && (
              <div className="auth-alert" role="alert">
                {error}
              </div>
            )}

            <form className="buy-modal__form" onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="sp-name">Service or Machinery Name</label>
                <input
                  id="sp-name"
                  type="text"
                  className="form-input"
                  placeholder="e.g. 55HP Mahindra Tractor with Rotavator"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="buy-modal__row">
                <div className="auth-field">
                  <label htmlFor="sp-cat">Service Category</label>
                  <select
                    id="sp-cat"
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {SERVICE_CATEGORIES.filter((c) => c !== "All").map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="auth-field">
                  <label htmlFor="sp-type">Machinery / Service Type</label>
                  <input
                    id="sp-type"
                    type="text"
                    className="form-input"
                    placeholder="Tractor, Harvester, Drone..."
                    value={machineryType}
                    onChange={(e) => setMachineryType(e.target.value)}
                  />
                </div>
              </div>

              <div className="buy-modal__row buy-modal__row--3">
                <div className="auth-field">
                  <label htmlFor="sp-price">Rental Price (&#8377;)</label>
                  <input
                    id="sp-price"
                    type="number"
                    min={1}
                    className="form-input"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="sp-unit">Billing Unit</label>
                  <select
                    id="sp-unit"
                    className="form-select"
                    value={billingUnit}
                    onChange={(e) => setBillingUnit(e.target.value)}
                  >
                    <option value="hour">per hour</option>
                    <option value="day">per day</option>
                    <option value="acre">per acre</option>
                    <option value="visit">per visit</option>
                  </select>
                </div>

                <div className="auth-field">
                  <label htmlFor="sp-min">Min Duration</label>
                  <input
                    id="sp-min"
                    type="number"
                    min={1}
                    className="form-input"
                    value={minDuration}
                    onChange={(e) => setMinDuration(e.target.value)}
                  />
                </div>
              </div>

              <div className="buy-modal__row">
                <div className="auth-field">
                  <label htmlFor="sp-provider">Owner / Provider Name</label>
                  <input
                    id="sp-provider"
                    type="text"
                    className="form-input"
                    placeholder="Provider or farm collective name"
                    value={providerName}
                    onChange={(e) => setProviderName(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="sp-location">Service Location</label>
                  <input
                    id="sp-location"
                    type="text"
                    className="form-input"
                    placeholder="District, State"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="buy-modal__row">
                <div className="auth-field">
                  <label htmlFor="sp-phone">Contact Phone</label>
                  <input
                    id="sp-phone"
                    type="tel"
                    className="form-input"
                    placeholder="+91 98XXXXXXXX"
                    value={providerPhone}
                    onChange={(e) => setProviderPhone(e.target.value)}
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="sp-transport">Transport Charge (&#8377;)</label>
                  <input
                    id="sp-transport"
                    type="number"
                    min={0}
                    className="form-input"
                    value={transportCharge}
                    onChange={(e) => setTransportCharge(e.target.value)}
                  />
                </div>
              </div>

              <div className="buy-modal__row">
                <div className="auth-field">
                  <label htmlFor="sp-preset">Image Preset</label>
                  <select
                    id="sp-preset"
                    className="form-select"
                    value={
                      PRESET_IMAGES.some((p) => p.value === imagePreview)
                        ? imagePreview
                        : ""
                    }
                    onChange={(e) => setImagePreview(e.target.value)}
                  >
                    <option value="" disabled>
                      Custom uploaded image
                    </option>
                    {PRESET_IMAGES.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="auth-field">
                  <label htmlFor="sp-upload">Or Upload Photo</label>
                  <label htmlFor="sp-upload" className="btn btn-secondary btn-sm upload-btn">
                    <ImagePlus size={15} />
                    Choose Image File
                    <input
                      id="sp-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      hidden
                    />
                  </label>
                </div>
              </div>

              <div className="provider-img-preview">
                <img src={imagePreview} alt="Service preview" />
              </div>

              <div className="auth-field">
                <label htmlFor="sp-desc">Service Description</label>
                <textarea
                  id="sp-desc"
                  rows={2}
                  className="form-textarea"
                  placeholder="Equipment horsepower, included operator, coverage area..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-primary btn-lg">
                Publish Service Listing
              </button>
            </form>
          </div>

          <div className="provider-right-col">
            <div className="provider-card">
              <div className="provider-card__head">
                <Settings size={20} />
                <h2>Incoming Booking Requests ({bookings.length})</h2>
              </div>

              {bookings.length === 0 ? (
                <p style={{ color: "var(--color-text-muted)" }}>
                  No booking requests yet.
                </p>
              ) : (
                <div className="provider-requests">
                  {bookings.map((bk) => (
                    <div key={bk.id} className="provider-request-item">
                      <div className="provider-request-top">
                        <div>
                          <strong>{bk.serviceName}</strong>
                          <p>
                            {bk.farmerName} &bull; {bk.farmLocation}
                          </p>
                          <p>
                            {bk.bookingDate} at {bk.startTime} ({bk.duration} {bk.billingUnit}s) &bull;{" "}
                            <strong>{formatINR(bk.totalEstimate)}</strong>
                          </p>
                        </div>
                        <span className={`status-pill status-pill--${bk.status.toLowerCase()}`}>
                          {bk.status}
                        </span>
                      </div>

                      <div className="provider-request-actions">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          disabled={bk.status === "Accepted" || bk.status === "Completed"}
                          onClick={() => updateBookingStatus(bk.id, "Accepted")}
                        >
                          <CheckCircle2 size={14} /> Accept
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          disabled={bk.status === "Rejected" || bk.status === "Completed"}
                          onClick={() => updateBookingStatus(bk.id, "Rejected")}
                        >
                          <XCircle size={14} /> Reject
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          disabled={bk.status === "Completed"}
                          onClick={() => updateBookingStatus(bk.id, "Completed")}
                        >
                          Complete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="provider-card">
              <div className="provider-card__head">
                <Tractor size={20} />
                <h2>Manage Configurable Rates &amp; Availability</h2>
              </div>

              <div className="provider-listings">
                {managedServices.map((svc) => (
                  <div key={svc.id} className="provider-listing-row">
                    <div>
                      <strong>{svc.name}</strong>
                      <p>
                        {svc.providerName} &bull; {svc.location}
                      </p>
                    </div>

                    <div className="provider-listing-controls">
                      {editingPriceId === svc.id ? (
                        <div className="inline-price-edit">
                          <input
                            type="number"
                            min={1}
                            className="form-input"
                            value={editedPrice}
                            onChange={(e) => setEditedPrice(e.target.value)}
                            aria-label={`Edit price for ${svc.name}`}
                          />
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => {
                              if (Number(editedPrice) > 0) {
                                updateServiceListing(svc.id, {
                                  price: Number(editedPrice),
                                });
                              }
                              setEditingPriceId(null);
                            }}
                          >
                            Save
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => {
                            setEditingPriceId(svc.id);
                            setEditedPrice(String(svc.price));
                          }}
                        >
                          {formatINR(svc.price)}/{svc.billingUnit} (Edit)
                        </button>
                      )}

                      <button
                        type="button"
                        className={`btn btn-sm ${
                          svc.availability === "Available" ? "btn-secondary" : "btn-lime"
                        }`}
                        onClick={() =>
                          toggleServiceAvailability(svc.id, svc.availability)
                        }
                      >
                        {svc.availability}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProviderPortal;
