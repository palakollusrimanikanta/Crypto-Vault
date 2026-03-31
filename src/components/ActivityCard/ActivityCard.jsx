import "./ActivityCard.css";

export default function ActivityCard({
  isPrimary,
  statTitle,
  statValue,
  statChange,
}) {
  return (
    <>
      <div className={isPrimary ? "stat-card primary" : "stat-card"}>
        <div className="stat-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
          </svg>
        </div>
        <div className="stat-content">
          <div className="stat-label">{statTitle}</div>
          <div className="stat-value">{statValue}</div>
          <div className="stat-change positive">{statChange}</div>
        </div>
      </div>
    </>
  );
}
