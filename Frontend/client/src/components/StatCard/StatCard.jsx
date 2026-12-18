import "./StatCard.css";

function StatCard({ title, value, icon: Icon, hint }) {
  return (
    <article className="stat-card">
      <div className="stat-card__top">
        {Icon && (
          <span className="stat-card__icon" aria-hidden="true">
            <Icon size={24} strokeWidth={2} />
          </span>
        )}
        <span className="stat-card__accent-dot" aria-hidden="true" />
      </div>
      <h3 className="stat-card__value">{value}</h3>
      <p className="stat-card__title">{title}</p>
      {hint && <span className="stat-card__hint">{hint}</span>}
    </article>
  );
}

export default StatCard;
