import Logo from "../Logo/Logo";
import SidebarFooter from "../SidebarFooter/SidebarFooter";
import "./SidebarSection.css";
import SidebarMenu from "../SidebarMenu/SidebarMenu";
import { useState } from "react";

export default function SidebarSection({ menuHandler }) {
  const [dashboardClassName, setDashboardClassName] =
    useState("nav-item active");
  const [marketsClassName, setMarketsClassName] = useState("nav-item");
  const [walletClassName, setWalletClassName] = useState("nav-item");
  const [settingsClassName, setSettingsClassName] = useState("nav-item");

  const handleMenuChange = (item) => {
    if (item === "dashboard") {
      setDashboardClassName("nav-item active");
      setMarketsClassName("nav-item");
      setWalletClassName("nav-item");
      setSettingsClassName("nav-item");
    } else if (item === "markets") {
      setDashboardClassName("nav-item");
      setMarketsClassName("nav-item active");
      setWalletClassName("nav-item");
      setSettingsClassName("nav-item");
    } else if (item === "wallet") {
      setDashboardClassName("nav-item");
      setMarketsClassName("nav-item");
      setWalletClassName("nav-item active");
      setSettingsClassName("nav-item");
    } else if (item === "settings") {
      setDashboardClassName("nav-item");
      setMarketsClassName("nav-item");
      setWalletClassName("nav-item");
      setSettingsClassName("nav-item active");
    }
    menuHandler(item);
  };

  return (
    <aside className="sidebar" id="sidebar">
      <Logo />
      {/* Main Menu Section */}
      <SidebarMenu sectionTitle="Main Menu">
        <a
          onClick={() => handleMenuChange("dashboard")}
          className={dashboardClassName}
        >
          <svg
            className="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          Dashboard
        </a>
        <a
          onClick={() => handleMenuChange("markets")}
          className={marketsClassName}
        >
          <svg
            className="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          Markets
        </a>
        <a
          onClick={() => handleMenuChange("wallet")}
          className={walletClassName}
        >
          <svg
            className="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
          Wallet
        </a>
      </SidebarMenu>
      {/* Account Section */}
      <SidebarMenu sectionTitle="Account">
        <a onClick={() => handleMenuChange("settings")} className="nav-item">
          <svg
            className="nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
          </svg>
          Settings
        </a>
      </SidebarMenu>
      <SidebarFooter />
    </aside>
  );
}
