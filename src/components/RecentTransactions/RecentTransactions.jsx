import CardHeader from "../CardHeader/CardHeader";
import "./RecentTransactions.css";

export default function RecentTransactions() {
  return (
    <div className="card transactions-card">
      <CardHeader cardTitle="Recent Transactions">
        <a href="#" className="view-all">
          View All
        </a>
      </CardHeader>
      <div className="transactions-list">
        <div className="transaction-item">
          <div className="transaction-icon buy">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            </svg>
          </div>
          <div className="transaction-details">
            <span className="transaction-title">Buy BTC</span>
            <span className="transaction-date">Today, 2:45 PM</span>
          </div>
          <div className="transaction-amount positive">+0.0234 BTC</div>
        </div>
        <div className="transaction-item">
          <div className="transaction-icon sell">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
            </svg>
          </div>
          <div className="transaction-details">
            <span className="transaction-title">Sell ETH</span>
            <span className="transaction-date">Today, 11:20 AM</span>
          </div>
          <div className="transaction-amount negative">-0.805 ETH</div>
        </div>
        <div className="transaction-item">
          <div className="transaction-icon transfer">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="17 1 21 5 17 9" />
              <path d="M3 11V9a4 4 0 014-4h14" />
              <polyline points="7 23 3 19 7 15" />
              <path d="M21 13v2a4 4 0 01-4 4H3" />
            </svg>
          </div>
          <div className="transaction-details">
            <span className="transaction-title">Transfer USDT</span>
            <span className="transaction-date">Yesterday</span>
          </div>
          <div className="transaction-amount">500 USDT</div>
        </div>
        <div className="transaction-item">
          <div className="transaction-icon buy">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            </svg>
          </div>
          <div className="transaction-details">
            <span className="transaction-title">Buy SOL</span>
            <span className="transaction-date">Dec 28, 2025</span>
          </div>
          <div className="transaction-amount positive">+15.5 SOL</div>
        </div>
      </div>
    </div>
  );
}
