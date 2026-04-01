import AssetPerformanceChart from "../AssetPerformanceChart/AssetPerformanceChart";
import BTCTradingCard from "../BTCTradingCard/BTCTradingCard";
import DashboardBottom from "../DashboardBottom/DashboardBottom";
import DashboardRightSection from "../DashboardRightSection/DashboardRightSection";
import ETHTradingCard from "../ETHTradingCard/ETHTradingCard";
import MarketActivity from "../MarketActivity/MarketActivity";
import PortfolioChart from "../PortfolioChart/PortfolioChart";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="content-wrapper">
      <div className="content-left">
        <div className="charts-grid">
          <PortfolioChart />
          <AssetPerformanceChart />
          <BTCTradingCard />
          <ETHTradingCard />
        </div>
        <DashboardBottom />
        <MarketActivity />
      </div>
      {/* Dashboard Right Section Cards */}
      <DashboardRightSection />
    </div>
  );
}
