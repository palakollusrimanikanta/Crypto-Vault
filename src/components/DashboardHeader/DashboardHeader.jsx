import DashboardHeaderLeft from "../DashboardHeaderLeft/DashboardHeaderLeft";
import UserProfile from "../UserProfile/UserProfile";
import "./DashboardHeader.css";

export default function DashboardHeader({ title, description, isDashboard }) {
  return (
    <div className="header">
      <DashboardHeaderLeft title={title} description={description} />
      {isDashboard ? (
        <div className="header-right">
          <div className="header-search">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search..." />
          </div>
          <button className="notification-btn">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <span className="notification-badge">7</span>
          </button>
          <UserProfile />
        </div>
      ) : null}
    </div>
  );
}
