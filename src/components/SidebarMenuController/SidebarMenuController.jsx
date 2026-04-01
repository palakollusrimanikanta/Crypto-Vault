import DashboardHeader from "../DashboardHeader/DashboardHeader";
import DashboardMainSection from "../DashboardMainSection/DashboardMainSection";
import SidebarSection from "../SidebarSection/SidebarSection";
import { useState } from "react";
import "./SidebarMenuController.css";

export default function SidebarMenuController() {
  const [menuItem, setMenuItem] = useState("dashboard");

  const handleMenuChange = (menuItem) => {
    setMenuItem(menuItem);
  };

  return (
    <div className="dashboard">
      <SidebarSection menuHandler={handleMenuChange} />
      {menuItem === "dashboard" ? (
        <DashboardMainSection
          title="Dashboard"
          description="Welcome back! Here's your portfolio overview."
          isDashboard={true}
          sectionTitle="dashboard"
        />
      ) : null}
      {menuItem === "markets" ? (
        <DashboardMainSection
          title="Markets"
          description="Live cryptocurrency prices and market data"
          sectionTitle="markets"
        />
      ) : null}
      {menuItem === "wallet" ? (
        <DashboardMainSection
          title="Wallet"
          description="Manage your crypto assets and transactions"
          sectionTitle="wallet"
        />
      ) : null}
      {menuItem === "settings" ? (
        <DashboardMainSection
          title="Settings"
          description="Manage your account preferences and security"
          sectionTitle="settings"
        />
      ) : null}
    </div>
  );
}
