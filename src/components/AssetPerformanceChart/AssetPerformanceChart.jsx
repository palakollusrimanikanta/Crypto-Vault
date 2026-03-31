import CardHeader from "../CardHeader/CardHeader";

export default function AssetPerformanceChart() {
  return (
    <div className="card chart-card">
      <CardHeader cardTitle="Asset Performance">
        <div className="chart-tabs">
          <button className="chart-tab active">Week</button>
          <button className="chart-tab">Month</button>
          <button className="chart-tab">Year</button>
        </div>
      </CardHeader>
      <div className="chart-container">
        <svg
          className="bar-chart"
          viewBox="0 0 700 200"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="barGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#6b8e6b" }} />
              <stop offset="100%" style={{ stopColor: "#5a7a5a" }} />
            </linearGradient>
            <linearGradient id="barGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#b87333" }} />
              <stop offset="100%" style={{ stopColor: "#9a5f2a" }} />
            </linearGradient>
            <linearGradient id="barGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#c27878" }} />
              <stop offset="100%" style={{ stopColor: "#a85f5f" }} />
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

          <rect
            x="40"
            y="70"
            width="60"
            height="130"
            rx="4"
            fill="url(#barGradient1)"
          />
          <text
            x="70"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            BTC
          </text>
          <text
            x="70"
            y="60"
            textAnchor="middle"
            fill="var(--gain)"
            fontSize="13"
            fontWeight="600"
          >
            +8.2%
          </text>

          <rect
            x="130"
            y="90"
            width="60"
            height="110"
            rx="4"
            fill="url(#barGradient1)"
          />
          <text
            x="160"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            ETH
          </text>
          <text
            x="160"
            y="80"
            textAnchor="middle"
            fill="var(--gain)"
            fontSize="13"
            fontWeight="600"
          >
            +6.5%
          </text>

          <rect
            x="220"
            y="170"
            width="60"
            height="30"
            rx="4"
            fill="url(#barGradient2)"
          />
          <text
            x="250"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            USDT
          </text>
          <text
            x="250"
            y="160"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="13"
            fontWeight="600"
          >
            +0.1%
          </text>

          <rect
            x="310"
            y="50"
            width="60"
            height="150"
            rx="4"
            fill="url(#barGradient1)"
          />
          <text
            x="340"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            SOL
          </text>
          <text
            x="340"
            y="40"
            textAnchor="middle"
            fill="var(--gain)"
            fontSize="13"
            fontWeight="600"
          >
            +12.4%
          </text>

          <rect
            x="400"
            y="130"
            width="60"
            height="70"
            rx="4"
            fill="url(#barGradient2)"
          />
          <text
            x="430"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            BNB
          </text>
          <text
            x="430"
            y="120"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="13"
            fontWeight="600"
          >
            +2.8%
          </text>

          <rect
            x="490"
            y="140"
            width="60"
            height="60"
            rx="4"
            fill="url(#barGradient2)"
          />
          <text
            x="520"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            ADA
          </text>
          <text
            x="520"
            y="130"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="13"
            fontWeight="600"
          >
            +1.9%
          </text>

          <rect
            x="580"
            y="150"
            width="60"
            height="50"
            rx="4"
            fill="url(#barGradient3)"
          />
          <text
            x="610"
            y="190"
            textAnchor="middle"
            fill="var(--text-secondary)"
            fontSize="12"
          >
            XRP
          </text>
          <text
            x="610"
            y="140"
            textAnchor="middle"
            fill="var(--loss)"
            fontSize="13"
            fontWeight="600"
          >
            -1.2%
          </text>

          <line
            x1="0"
            y1="200"
            x2="700"
            y2="200"
            stroke="var(--border)"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}
