import { useState } from "react";
import { Calendar, CheckCircle2, Clock, MapPin, Truck, User, X } from "lucide-react";
import { Link } from "react-router-dom";
import { usePlatform } from "../../context/usePlatform";
import { calculateBookingBreakdown, formatINR } from "../../utils/pricing";
import "./Services.css";

function getTomorrowDate() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function BookingModal({ service, onClose }) {
  const { createBooking } = usePlatform();
  const [bookingDate, setBookingDate] = useState(getTomorrowDate);
  const [startTime, setStartTime] = useState("08:00");
  const [duration, setDuration] = useState(() =>
    service ? Math.max(service.minDuration || 1, service.billingUnit === "hour" ? 5 : 1) : 1
  );
  const [farmLocation, setFarmLocation] = useState("");
  const [farmerName, setFarmerName] = useState("");
  const [error, setError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  if (!service) return null;

  const minDur = service.minDuration || 1;
  const breakdown = calculateBookingBreakdown({
    unitPrice: service.price,
    duration,
    minDuration: minDur,
    transportCharge: service.transportCharge || 0,
    billingUnit: service.billingUnit,
  });

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!bookingDate || !startTime || !farmLocation.trim() || !farmerName.trim()) {
      setError("Please complete booking date, start time, farmer name, and farm location.");
      return;
    }
    if (Number(duration) < minDur) {
      setError(`Minimum booking duration for this service is ${minDur} ${service.billingUnit}(s).`);
      return;
    }
    setError("");
    const saved = createBooking({
      serviceId: service.id,
      serviceName: service.name,
      category: service.category,
      machineryType: service.machineryType,
      providerName: service.providerName,
      providerLocation: service.location,
      bookingDate,
      startTime,
      duration: breakdown.duration,
      billingUnit: service.billingUnit,
      unitPrice: breakdown.unitPrice,
      baseCost: breakdown.baseCost,
      transportCharge: breakdown.transportCharge,
      totalEstimate: breakdown.totalEstimate,
      farmLocation: farmLocation.trim(),
      farmerName: farmerName.trim(),
    });
    setConfirmedBooking(saved);
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card booking-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close booking form"
        >
          <X size={20} />
        </button>

        {confirmedBooking ? (
          <div className="booking-success">
            <span className="booking-success__icon">
              <CheckCircle2 size={32} />
            </span>
            <span className="badge badge-green">Booking Request Sent</span>
            <h3>Booking #{confirmedBooking.id} Confirmed</h3>
            <p>
              Your request for <strong>{confirmedBooking.serviceName}</strong> with{" "}
              <strong>{confirmedBooking.providerName}</strong> has been saved with status{" "}
              <strong>{confirmedBooking.status}</strong>.
            </p>

            <div className="price-breakdown-box">
              <div className="price-breakdown-row">
                <span>Date &amp; Start Time</span>
                <span>{confirmedBooking.bookingDate} at {confirmedBooking.startTime}</span>
              </div>
              <div className="price-breakdown-row">
                <span>
                  Rental ({formatINR(confirmedBooking.unitPrice)} &times;{" "}
                  {confirmedBooking.duration} {confirmedBooking.billingUnit}s)
                </span>
                <span>{formatINR(confirmedBooking.baseCost)}</span>
              </div>
              <div className="price-breakdown-row">
                <span>Additional Transportation Charge</span>
                <span>{formatINR(confirmedBooking.transportCharge)}</span>
              </div>
              <div className="price-breakdown-total">
                <span>Final Estimated Amount</span>
                <strong>{formatINR(confirmedBooking.totalEstimate)}</strong>
              </div>
            </div>

            <div className="product-modal__footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Done
              </button>
              <Link to="/bookings" className="btn btn-primary" onClick={onClose}>
                View in My Rentals
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="buy-modal__header">
              <span className="badge badge-green">{service.category}</span>
              <h3 id="booking-modal-title">Book {service.name}</h3>
              <p>
                Provider: <strong>{service.providerName}</strong> ({service.location}) &bull;{" "}
                Rate: <strong>{formatINR(service.price)}/{service.billingUnit}</strong>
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
                  <label htmlFor="bk-date">
                    <Calendar size={14} /> Booking Date
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    className="form-input"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="bk-time">
                    <Clock size={14} /> Starting Time
                  </label>
                  <input
                    id="bk-time"
                    type="time"
                    className="form-input"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="buy-modal__row">
                <div className="auth-field">
                  <label htmlFor="bk-duration">
                    Number of {service.billingUnit}s (Min {minDur})
                  </label>
                  <input
                    id="bk-duration"
                    type="number"
                    min={minDur}
                    max={200}
                    className="form-input"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                  />
                </div>

                <div className="auth-field">
                  <label htmlFor="bk-farmer">
                    <User size={14} /> Your Name
                  </label>
                  <input
                    id="bk-farmer"
                    type="text"
                    className="form-input"
                    placeholder="Farmer / Buyer Name"
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-field">
                <label htmlFor="bk-location">Farm Location</label>
                <div className="input-group">
                  <MapPin size={16} className="input-icon" />
                  <input
                    id="bk-location"
                    type="text"
                    className="form-input form-input--with-icon"
                    placeholder="Survey/Plot no., Village, Taluka, District"
                    value={farmLocation}
                    onChange={(e) => setFarmLocation(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="price-breakdown-box" aria-live="polite">
                <div className="price-breakdown-row">
                  <span>Hourly / Unit Rate (Provider Configured)</span>
                  <span>
                    {formatINR(breakdown.unitPrice)} / {service.billingUnit}
                  </span>
                </div>
                <div className="price-breakdown-row">
                  <span>
                    Rental Cost ({formatINR(breakdown.unitPrice)} &times;{" "}
                    {breakdown.duration} {service.billingUnit}
                    {breakdown.duration > 1 ? "s" : ""})
                  </span>
                  <span>{formatINR(breakdown.baseCost)}</span>
                </div>
                <div className="price-breakdown-row">
                  <span className="transport-label">
                    <Truck size={14} /> Additional Transportation Charge
                  </span>
                  <span>
                    {breakdown.transportCharge > 0
                      ? formatINR(breakdown.transportCharge)
                      : "None (₹0)"}
                  </span>
                </div>
                <div className="price-breakdown-total">
                  <span>Final Estimated Amount</span>
                  <strong>{formatINR(breakdown.totalEstimate)}</strong>
                </div>
              </div>

              <div className="product-modal__footer">
                <button type="button" className="btn btn-secondary" onClick={onClose}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <CheckCircle2 size={16} />
                  Confirm Booking ({formatINR(breakdown.totalEstimate)})
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default BookingModal;
