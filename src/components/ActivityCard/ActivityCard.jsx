import "./ActivityCard.css";

export default function ActivityCard({
  isPrimary,
  statTitle,
  statValue,
  statChange,
  children,
  statChangeStatus,
}) {
  return (
    <>
      <div className={isPrimary ? "stat-card primary" : "stat-card"}>
        {children}
        <div className="stat-content">
          <div className="stat-label">{statTitle}</div>
          <div className="stat-value">{statValue}</div>
          <div className={`stat-change ${statChangeStatus}`}>{statChange}</div>
        </div>
      </div>
    </>
  );
}
