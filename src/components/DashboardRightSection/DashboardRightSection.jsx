import ActivityCard from "../ActivityCard/ActivityCard";
import "./DashboardRightSection.css";

export default function DashboardRightSection() {
  const nameList = {
    statPrimaryClassName: "stat-card",
    statContentClassName: "stat-content",
    statLabelClassName: "stat-label",
    statValueClassName: "stat-value",
    statChangeClassName: `stat-change`,
  };

  return (
    <div className="content-right">
      <ActivityCard
        isPrimary={true}
        statTitle="Total Balance"
        statValue="$84,254.32"
        statChange="+12.5% this month"
        statChangeStatus="positive"
        classNameList={nameList}
      >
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
      </ActivityCard>

      <ActivityCard
        statTitle="Total Profit"
        statValue="$12,847.00"
        statChange="+8.2% vs last week"
        statChangeStatus="positive"
        classNameList={nameList}
      >
        <div className="stat-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        </div>
      </ActivityCard>

      <ActivityCard
        statTitle="Pending Orders"
        statValue="7"
        statChange="3 buy, 4 sell"
        classNameList={nameList}
      >
        <div className="stat-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </div>
      </ActivityCard>

      <ActivityCard
        statTitle="Active Assets"
        statValue="12"
        statChange="Across 4 wallets"
        classNameList={nameList}
      >
        <div className="stat-icon">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
      </ActivityCard>
    </div>
  );
}
