import CardHeader from "../CardHeader/CardHeader";

export default function PortfolioHealth() {
  return (
    <div className="card">
      <CardHeader cardTitle="Portfolio Health" />
      <div className="gauge-container">
        <svg className="gauge" viewBox="0 0 120 80">
          <defs>
            <linearGradient
              id="gaugeGradient1"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" style={{ stopColor: "#c27878" }} />
              <stop offset="50%" style={{ stopColor: "#c9a878" }} />
              <stop offset="100%" style={{ stopColor: "#6b8e6b" }} />
            </linearGradient>
          </defs>
          <path
            d="M15,70 A45,45 0 0,1 105,70"
            fill="none"
            stroke="var(--border)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M15,70 A45,45 0 0,1 105,70"
            fill="none"
            stroke="url(#gaugeGradient1)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="120 141"
          />
          <circle cx="89" cy="45" r="6" fill="#6b8e6b" />
        </svg>
        <div className="gauge-value">85%</div>
        <div className="gauge-label">Excellent</div>
      </div>
    </div>
  );
}
