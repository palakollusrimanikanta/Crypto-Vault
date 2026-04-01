import AssetPerformanceChart from "../AssetPerformanceChart/AssetPerformanceChart";
import BTCTradingCard from "../BTCTradingCard/BTCTradingCard";
import Dashboard from "../Dashboard/Dashboard";
import DashboardBottom from "../DashboardBottom/DashboardBottom";
import DashboardHeader from "../DashboardHeader/DashboardHeader";
import DashboardRightSection from "../DashboardRightSection/DashboardRightSection";
import ETHTradingCard from "../ETHTradingCard/ETHTradingCard";
import MarketActivity from "../MarketActivity/MarketActivity";
import MarketMainSection from "../MarketsMenuTab/MarketMainSection/MarketMainSection";
import PortfolioChart from "../PortfolioChart/PortfolioChart";
import "./DashboardMainSection.css";

export default function DashboardMainSection({
  title,
  description,
  isDashboard,
  sectionTitle,
}) {
  console.log("Dashboard Main Section " + sectionTitle);

  return (
    <main className="main-content">
      <DashboardHeader
        title={title}
        description={description}
        isDashboard={isDashboard}
      />
      {sectionTitle === "dashboard" ? <Dashboard /> : null}
      {sectionTitle === "markets" ? <MarketMainSection /> : null}
    </main>
  );
}
