import ActivityCard from "../ActivityCard/ActivityCard";
import "./DashboardRightSection.css";

export default function DashboardRightSection() {
  return (
    <div className="content-right">
      <ActivityCard
        isPrimary={true}
        statTitle="Total Balance"
        statValue="$84,254.32"
        statChange="+12.5% this month"
      />

      <ActivityCard
        statTitle="Total Profit"
        statValue="$12,847.00"
        statChange="+8.2% vs last week"
      />

      <ActivityCard
        statTitle="Pending Orders"
        statValue="7"
        statChange="3 buy, 4 sell"
      />

      <ActivityCard
        statTitle="Active Assets"
        statValue="12"
        statChange="Across 4 wallets"
      />
    </div>
  );
}
