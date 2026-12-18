import { Link } from "react-router-dom";
import { CalendarCheck, Clock, Eye, MapPin, Truck, User } from "lucide-react";
import { formatINR } from "../../utils/pricing";
import SmartImage from "../common/SmartImage";
import "./Services.css";

function ServiceCard({ service, onBookNow }) {
  const isAvailable = service.availability === "Available";

  return (
    <article className="service-card">
      <div className="service-card__media">
        <SmartImage
          src={service.image}
          alt={service.name}
          category={service.category}
          className="service-card__img"
          loading="lazy"
        />
        <span className="service-card__cat-pill">{service.category}</span>
        <span
          className={`service-card__avail-pill ${
            isAvailable ? "service-card__avail-pill--ok" : "service-card__avail-pill--busy"
          }`}
        >
          {service.availability}
        </span>
      </div>

      <div className="service-card__body">
        <div className="service-card__top-row">
          <span className="badge badge-lime">{service.machineryType}</span>
          <p className="service-card__price">
            {formatINR(service.price)}
            <span>/{service.billingUnit}</span>
          </p>
        </div>

        <h3 className="service-card__title">{service.name}</h3>

        <div className="service-card__meta">
          <span>
            <User size={14} />
            {service.providerName}
          </span>
          <span>
            <MapPin size={14} />
            {service.location} ({service.distanceKm} km)
          </span>
          <span>
            <Clock size={14} />
            Min booking: {service.minDuration} {service.billingUnit}
            {service.minDuration > 1 ? "s" : ""}
          </span>
          {service.transportCharge > 0 && (
            <span>
              <Truck size={14} />
              Transport charge: +{formatINR(service.transportCharge)}
            </span>
          )}
        </div>

        <div className="service-card__actions">
          <Link
            to={`/services/${service.id}`}
            className="btn btn-secondary btn-sm"
          >
            <Eye size={14} />
            View Details
          </Link>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onBookNow(service)}
          >
            <CalendarCheck size={14} />
            Book Now
          </button>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
