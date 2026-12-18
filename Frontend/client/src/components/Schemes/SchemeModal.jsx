import { CheckCircle, ExternalLink, Landmark, Shield, X } from "lucide-react";
import "./Schemes.css";

function SchemeModal({ scheme, onClose }) {
  if (!scheme) return null;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="modal-card scheme-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="scheme-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close scheme details"
        >
          <X size={20} />
        </button>

        <div className="scheme-modal__header">
          <span className="scheme-card__icon" aria-hidden="true">
            <Landmark size={22} />
          </span>
          <div>
            <span className="badge badge-green">{scheme.tag}</span>
            <h3 id="scheme-modal-title">{scheme.title}</h3>
          </div>
        </div>

        <p className="scheme-modal__desc">{scheme.shortDescription}</p>

        <div className="scheme-modal__sections">
          <div className="scheme-card__detail-box">
            <span className="scheme-card__label">
              <Shield size={15} />
              Eligibility Information
            </span>
            <p>{scheme.eligibility}</p>
          </div>

          <div className="scheme-card__detail-box">
            <span className="scheme-card__label">
              <CheckCircle size={15} />
              Program Benefits
            </span>
            <p>{scheme.benefits}</p>
          </div>
        </div>

        <p className="scheme-modal__disclaimer">
          Official scheme guidelines and regional criteria should always be
          verified directly on the official government portal before applying.
        </p>

        <div className="product-modal__footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
          <a
            href={scheme.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Official Portal
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default SchemeModal;
