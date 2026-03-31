import CardHeader from "../CardHeader/CardHeader";

export default function RiskMeter() {
  return (
    <div className="card">
      <CardHeader cardTitle="Risk Level" />
      <div className="gauge-container">
        <svg className="gauge" viewBox="0 0 120 80">
          <defs>
            <linearGradient
              id="gaugeGradient2"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" style={{ stopColor: "#6b8e6b" }} />
              <stop offset="50%" style={{ stopColor: "#c9a878" }} />
              <stop offset="100%" style={{ stopColor: "#c27878" }} />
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
            stroke="url(#gaugeGradient2)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray="50 141"
          />
          <circle cx="52" cy="30" r="6" fill="#c9a878" />
        </svg>
        <div className="gauge-value">35%</div>
        <div className="gauge-label">Moderate</div>
      </div>
    </div>
  );
}
