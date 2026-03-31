import CardHeader from "../CardHeader/CardHeader";
import "./AssetAllocation.css";

export default function AssetAllocation() {
  return (
    <>
      <div className="card">
        <CardHeader cardTitle="Asset Allocation"></CardHeader>
        <div className="donut-chart-container">
          <svg className="donut-chart" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="#f7931a"
              strokeWidth="18"
              strokeDasharray="113 170"
              strokeDashoffset="-42"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="#627eea"
              strokeWidth="18"
              strokeDasharray="71 212"
              strokeDashoffset="-155"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="#26a17b"
              strokeWidth="18"
              strokeDasharray="57 226"
              strokeDashoffset="-226"
              strokeLinecap="round"
            />
            <circle
              cx="60"
              cy="60"
              r="45"
              fill="none"
              stroke="#b87333"
              strokeWidth="18"
              strokeDasharray="42 241"
              strokeDashoffset="-283"
              strokeLinecap="round"
            />
          </svg>
          <div className="donut-legend">
            <div className="legend-item">
              <span className="legend-dot btc"></span>BTC 40%
            </div>
            <div className="legend-item">
              <span className="legend-dot eth"></span>ETH 25%
            </div>
            <div className="legend-item">
              <span className="legend-dot usdt"></span>USDT 20%
            </div>
            <div className="legend-item">
              <span className="legend-dot other"></span>Other 15%
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
