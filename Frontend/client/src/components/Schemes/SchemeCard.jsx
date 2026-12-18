import { ArrowRight, CheckCircle, Landmark, Shield } from "lucide-react";
import "./Schemes.css";

function SchemeCard({ scheme, onLearnMore }) {
  return (
    <article className="scheme-card">
      <div className="scheme-card__top">
        <span className="scheme-card__icon" aria-hidden="true">
          <Landmark size={20} />
        </span>
        <span className="badge badge-green">{scheme.tag}</span>
      </div>

      <h3 className="scheme-card__title">{scheme.title}</h3>
      <p className="scheme-card__desc">{scheme.shortDescription}</p>

      <div className="scheme-card__details">
        <div className="scheme-card__detail-box">
          <span className="scheme-card__label">
            <Shield size={14} />
            Eligibility Overview
          </span>
          <p>{scheme.eligibility}</p>
        </div>
        <div className="scheme-card__detail-box">
          <span className="scheme-card__label">
            <CheckCircle size={14} />
            Key Benefits
          </span>
          <p>{scheme.benefits}</p>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-sm scheme-card__btn"
        onClick={() => onLearnMore(scheme)}
      >
        Learn More
        <ArrowRight size={15} />
      </button>
    </article>
  );
}

export default SchemeCard;
