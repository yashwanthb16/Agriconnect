import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar, CheckCircle2, Clock, MapPin, Tractor, Truck } from "lucide-react";
import { usePlatform } from "../../context/usePlatform";
import { formatINR } from "../../utils/pricing";
import "../Home/Home.css";
import "../ProviderPortal/ProviderPortal.css";
import "./Bookings.css";

const STATUS_FILTERS = ["All", "Pending", "Accepted", "Rejected", "Completed"];

function Bookings() {
  const { bookings, updateBookingStatus } = usePlatform();
  const [viewMode, setViewMode] = useState("all");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredBookings = useMemo(() => {
    return bookings.filter((bk) => {
      const matchMode =
        viewMode === "all" || bk.category === "Tractor and Machinery Rental";
      const matchStatus = statusFilter === "All" || bk.status === statusFilter;
      return matchMode && matchStatus;
    });
  }, [bookings, viewMode, statusFilter]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="page-banner__eyebrow">
            <Tractor size={16} />
            Booking History &amp; Active Rentals
          </span>
          <h1 className="page-banner__title">My Rentals &amp; Service Bookings</h1>
          <p className="page-banner__subtitle">
            Track machinery rental hours, service schedules, cost breakdowns,
            and live provider approval status.
          </p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="bookings-toolbar">
            <div className="bookings-tabs" role="tablist" aria-label="Booking view">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "all"}
                className={`category-pill ${viewMode === "all" ? "category-pill--active" : ""}`}
                onClick={() => setViewMode("all")}
              >
                All Bookings ({bookings.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "rentals"}
                className={`category-pill ${viewMode === "rentals" ? "category-pill--active" : ""}`}
                onClick={() => setViewMode("rentals")}
              >
                Machinery Rentals
              </button>
            </div>

            <div className="bookings-status-pills">
              {STATUS_FILTERS.map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`category-pill ${statusFilter === st ? "category-pill--active" : ""}`}
                  onClick={() => setStatusFilter(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state__icon">
                <Tractor size={26} />
              </div>
              <h2 className="empty-state__title">No bookings match this filter</h2>
              <p className="empty-state__desc">
                Book a tractor, rotavator, irrigation service, or crop transport
                from our Agricultural Services directory.
              </p>
              <Link to="/services" className="btn btn-primary">
                Browse Services &amp; Machinery
              </Link>
            </div>
          ) : (
            <div className="bookings-grid">
              {filteredBookings.map((bk) => (
                <article key={bk.id} className="booking-card">
                  <div className="booking-card__head">
                    <div>
                      <span className="badge badge-lime">{bk.category}</span>
                      <h3>{bk.serviceName}</h3>
                      <p className="booking-card__provider">
                        Booking #{bk.id} &bull; Provider: <strong>{bk.providerName}</strong>
                      </p>
                    </div>
                    <span className={`status-pill status-pill--${bk.status.toLowerCase()}`}>
                      {bk.status}
                    </span>
                  </div>

                  <div className="booking-card__meta">
                    <span>
                      <Calendar size={15} />
                      {bk.bookingDate} at {bk.startTime}
                    </span>
                    <span>
                      <Clock size={15} />
                      {bk.duration} {bk.billingUnit}
                      {bk.duration > 1 ? "s" : ""} @ {formatINR(bk.unitPrice)}/{bk.billingUnit}
                    </span>
                    <span>
                      <MapPin size={15} />
                      {bk.farmLocation}
                    </span>
                  </div>

                  <div className="price-breakdown-box">
                    <div className="price-breakdown-row">
                      <span>Base Rental Cost</span>
                      <span>{formatINR(bk.baseCost)}</span>
                    </div>
                    <div className="price-breakdown-row">
                      <span className="transport-label">
                        <Truck size={14} /> Transport Charge
                      </span>
                      <span>{formatINR(bk.transportCharge)}</span>
                    </div>
                    <div className="price-breakdown-total">
                      <span>Final Estimated Total</span>
                      <strong>{formatINR(bk.totalEstimate)}</strong>
                    </div>
                  </div>

                  <div className="booking-card__actions">
                    <Link to={`/services/${bk.serviceId}`} className="btn btn-secondary btn-sm">
                      Service Details
                    </Link>
                    {bk.status !== "Completed" && bk.status !== "Rejected" && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => updateBookingStatus(bk.id, "Completed")}
                      >
                        <CheckCircle2 size={14} />
                        Mark Completed
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default Bookings;
