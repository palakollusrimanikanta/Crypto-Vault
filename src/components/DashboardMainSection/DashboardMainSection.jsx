import AssetPerformanceChart from "../AssetPerformanceChart/AssetPerformanceChart";
import BTCTradingCard from "../BTCTradingCard/BTCTradingCard";
import DashboardBottom from "../DashboardBottom/DashboardBottom";
import DashboardHeader from "../DashboardHeader/DashboardHeader";
import DashboardRightSection from "../DashboardRightSection/DashboardRightSection";
import ETHTradingCard from "../ETHTradingCard/ETHTradingCard";
import MarketActivity from "../MarketActivity/MarketActivity";
import PortfolioChart from "../PortfolioChart/PortfolioChart";
import "./DashboardMainSection.css";

export default function DashboardMainSection() {
  return (
    <main className="main-content">
      <DashboardHeader />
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
    </main>
  );
}
