import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  MapPin,
  MessageSquare,
  Phone,
  Truck,
  User,
} from "lucide-react";
import { usePlatform } from "../../context/usePlatform";
import { useCart } from "../../context/useCart";
import { calculateBookingBreakdown, formatINR } from "../../utils/pricing";
import BookingModal from "../../components/Services/BookingModal";
import SmartImage from "../../components/common/SmartImage";
import "../../components/Services/Services.css";

function ServiceDetails() {
  const { id } = useParams();
  const { allServices } = usePlatform();
  const { showToast } = useCart();
  const service = allServices.find((s) => s.id === id);

  const [sampleDuration, setSampleDuration] = useState(service?.minDuration || 2);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [messageText, setMessageText] = useState("");

  if (!service) {
    return (
      <section className="section section-cream">
        <div className="container">
          <div className="empty-state">
            <h2 className="empty-state__title">Service Not Found</h2>
            <p className="empty-state__desc">
              The agricultural service or machinery listing you requested is not available.
            </p>
            <Link to="/services" className="btn btn-primary">
              Back to Services
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const estimate = calculateBookingBreakdown({
    unitPrice: service.price,
    duration: sampleDuration,
    minDuration: service.minDuration,
    transportCharge: service.transportCharge || 0,
    billingUnit: service.billingUnit,
  });

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    showToast(`Message sent to ${service.providerName} (${service.providerPhone})`);
    setMessageText("");
    setContactOpen(false);
  };

  return (
    <section className="section section-cream">
      <div className="container">
        <div style={{ marginBottom: "20px" }}>
          <Link to="/services" className="btn btn-ghost btn-sm">
            <ArrowLeft size={16} />
            Back to Agricultural Services
          </Link>
        </div>

        <div className="service-detail-grid">
          <div className="service-detail-card">
            <div className="service-detail-media">
              <SmartImage
                src={service.image}
                alt={service.name}
                category={service.category}
                loading="eager"
              />
            </div>
            <div className="service-detail-body">
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span className="badge badge-green">{service.category}</span>
                <span className="badge badge-lime">{service.machineryType}</span>
                <span className="badge badge-green">{service.availability}</span>
              </div>

              <h1>{service.name}</h1>
              <p style={{ color: "var(--color-text-muted)", lineHeight: 1.65 }}>
                {service.shortDescription}
              </p>

              <ul className="service-detail-highlights">
                {(service.highlights || []).map((h) => (
                  <li key={h}>
                    <CheckCircle2 size={17} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="service-detail-sidebar">
            <div>
              <p style={{ fontSize: "0.82rem", color: "var(--color-text-muted)" }}>
                Provider-Configured Rate
              </p>
              <p
                style={{
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "var(--color-primary-dark)",
                  fontFamily: "var(--font-heading)",
                }}
              >
                {formatINR(service.price)}
                <span style={{ fontSize: "0.95rem", fontWeight: 500 }}>
                  {" "}
                  / {service.billingUnit}
                </span>
              </p>
            </div>

            <div className="provider-contact-box">
              <span style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
                <User size={16} /> {service.providerName}
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                <MapPin size={15} /> {service.location} ({service.distanceKm} km away)
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", color: "var(--color-text-muted)" }}>
                <Phone size={15} /> {service.providerPhone}
              </span>
            </div>

            <div className="auth-field">
              <label htmlFor="detail-dur">
                Estimate Cost ({service.billingUnit}s, Min {service.minDuration})
              </label>
              <input
                id="detail-dur"
                type="number"
                min={service.minDuration}
                className="form-input"
                value={sampleDuration}
                onChange={(e) => setSampleDuration(e.target.value)}
              />
            </div>

            <div className="price-breakdown-box">
              <div className="price-breakdown-row">
                <span>
                  {formatINR(estimate.unitPrice)} &times; {estimate.duration} {service.billingUnit}s
                </span>
                <span>{formatINR(estimate.baseCost)}</span>
              </div>
              <div className="price-breakdown-row">
                <span className="transport-label">
                  <Truck size={14} /> Transport
                </span>
                <span>{formatINR(estimate.transportCharge)}</span>
              </div>
              <div className="price-breakdown-total">
                <span>Estimated Total</span>
                <strong>{formatINR(estimate.totalEstimate)}</strong>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => setIsBookingOpen(true)}
            >
              <CalendarCheck size={18} />
              Book Now
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setContactOpen((v) => !v)}
            >
              <MessageSquare size={16} />
              Contact Provider
            </button>

            {contactOpen && (
              <form className="buy-modal__form" onSubmit={handleContactSubmit}>
                <textarea
                  rows={3}
                  className="form-textarea"
                  placeholder={`Ask ${service.providerName} about field availability or equipment specs...`}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary btn-sm">
                  Send Inquiry
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>

      {isBookingOpen && (
        <BookingModal
          key={service.id}
          service={service}
          onClose={() => setIsBookingOpen(false)}
        />
      )}
    </section>
  );
}

export default ServiceDetails;
