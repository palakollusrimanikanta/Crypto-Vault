import AssetAllocation from "../AssetAllocation/AssetAllocation.jsx";
import PortfolioHealth from "../PortfolioHealth/PortfolioHealth.jsx";
import RiskMeter from "../RiskMeter/RiskMeter.jsx";
import "./DashboardBottom.css";

export default function DashboardBottom() {
  return (
    <div className="bottom-row">
      <AssetAllocation />
      <PortfolioHealth />
      <RiskMeter />
    </div>
  );
}
