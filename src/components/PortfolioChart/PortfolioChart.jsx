import CardHeader from "../CardHeader/CardHeader";
import "./PortfolioChart.css";

export default function PortfolioChart() {
  return (
    <div className="card chart-card">
      <CardHeader cardTitle="Portfolio Overview">
        <div className="chart-tabs">
          <button className="chart-tab active">1D</button>
          <button className="chart-tab">1W</button>
          <button className="chart-tab">1M</button>
          <button className="chart-tab">1Y</button>
        </div>
      </CardHeader>
      <div className="chart-container">
        <svg
          className="line-chart"
          viewBox="0 0 700 200"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: "#b87333" }} />
              <stop offset="50%" style={{ stopColor: "#c9845a" }} />
              <stop offset="100%" style={{ stopColor: "#daa57a" }} />
            </linearGradient>
            <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop
                offset="0%"
                style={{ stopColor: "#b87333", stopOpacity: 0.4 }}
              />
              <stop
                offset="50%"
                style={{ stopColor: "#b87333", stopOpacity: 0.15 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "#b87333", stopOpacity: 0 }}
              />
            </linearGradient>
          </defs>
          <line
            x1="0"
            y1="40"
            x2="700"
            y2="40"
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="80"
            x2="700"
            y2="80"
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="120"
            x2="700"
            y2="120"
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />
          <line
            x1="0"
            y1="160"
            x2="700"
            y2="160"
            stroke="var(--chart-grid)"
            strokeWidth="1"
          />

          <polygon
            points="50,140 150,120 250,85 350,95 450,60 550,70 650,35 650,200 50,200"
            fill="url(#areaGradient)"
          />

          <polyline
            points="50,140 150,120 250,85 350,95 450,60 550,70 650,35"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="50" cy="140" r="5" fill="#b87333" />
          <circle cx="150" cy="120" r="5" fill="#b87333" />
          <circle cx="250" cy="85" r="5" fill="#b87333" />
          <circle cx="350" cy="95" r="5" fill="#b87333" />
          <circle cx="450" cy="60" r="5" fill="#b87333" />
          <circle cx="550" cy="70" r="5" fill="#b87333" />
          <circle cx="650" cy="35" r="5" fill="#b87333" />
        </svg>
        <div className="chart-labels">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>
        </div>
      </div>
    </div>
  );
}
