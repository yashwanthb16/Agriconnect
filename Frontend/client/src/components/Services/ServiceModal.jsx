import { Link } from "react-router-dom";
import { CheckCircle2, MapPin, X } from "lucide-react";
import "./Services.css";

function ServiceModal({ service, onClose }) {
  if (!service) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close service details"
        >
          <X size={20} />
        </button>

        <div className="service-modal__media">
          <img src={service.image} alt={service.title} />
        </div>

        <div className="service-modal__body">
          <span className="badge badge-green">{service.category}</span>
          <h3 id="service-modal-title" className="service-modal__title">
            {service.title}
          </h3>
          <p className="service-modal__desc">{service.shortDescription}</p>

          <ul className="service-modal__highlights">
            {service.highlights.map((point) => (
              <li key={point}>
                <CheckCircle2 size={16} />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="service-modal__availability">
            <MapPin size={16} />
            <span>{service.availability}</span>
          </div>

          <div className="product-modal__footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <Link to="/register" className="btn btn-primary" onClick={onClose}>
              Get Started with Service
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServiceModal;
