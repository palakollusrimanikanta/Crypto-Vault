import CardHeader from "../CardHeader/CardHeader";
import "./ETHTradingCard.css";
export default function ETHTradingCard() {
  return (
    <div className="card chart-card">
      <CardHeader cardTitle="ETH/USD">
        <div className="trading-pair">
          <span className="pair-price">$2,284.50</span>
          <span className="pair-change positive">+1.87%</span>
        </div>
      </CardHeader>
      <div className="candlestick-chart">
        <svg viewBox="0 0 400 150" preserveAspectRatio="none">
          <line
            x1="20"
            y1="40"
            x2="20"
            y2="80"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="15" y="50" width="10" height="20" fill="#6b8e6b" />
          <line
            x1="50"
            y1="35"
            x2="50"
            y2="75"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="45" y="45" width="10" height="20" fill="#6b8e6b" />
          <line
            x1="80"
            y1="30"
            x2="80"
            y2="70"
            stroke="#c27878"
            strokeWidth="1"
          />
          <rect x="75" y="40" width="10" height="20" fill="#c27878" />
          <line
            x1="110"
            y1="45"
            x2="110"
            y2="90"
            stroke="#c27878"
            strokeWidth="1"
          />
          <rect x="105" y="55" width="10" height="25" fill="#c27878" />
          <line
            x1="140"
            y1="40"
            x2="140"
            y2="75"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="135" y="50" width="10" height="15" fill="#6b8e6b" />
          <line
            x1="170"
            y1="35"
            x2="170"
            y2="70"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="165" y="45" width="10" height="15" fill="#6b8e6b" />
          <line
            x1="200"
            y1="30"
            x2="200"
            y2="65"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="195" y="40" width="10" height="15" fill="#6b8e6b" />
          <line
            x1="230"
            y1="25"
            x2="230"
            y2="60"
            stroke="#c27878"
            strokeWidth="1"
          />
          <rect x="225" y="35" width="10" height="15" fill="#c27878" />
          <line
            x1="260"
            y1="35"
            x2="260"
            y2="75"
            stroke="#c27878"
            strokeWidth="1"
          />
          <rect x="255" y="45" width="10" height="20" fill="#c27878" />
          <line
            x1="290"
            y1="30"
            x2="290"
            y2="65"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="285" y="40" width="10" height="15" fill="#6b8e6b" />
          <line
            x1="320"
            y1="20"
            x2="320"
            y2="55"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="315" y="30" width="10" height="15" fill="#6b8e6b" />
          <line
            x1="350"
            y1="15"
            x2="350"
            y2="50"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="345" y="25" width="10" height="15" fill="#6b8e6b" />
          <line
            x1="380"
            y1="25"
            x2="380"
            y2="60"
            stroke="#6b8e6b"
            strokeWidth="1"
          />
          <rect x="375" y="35" width="10" height="15" fill="#6b8e6b" />
        </svg>
      </div>
    </div>
  );
}
