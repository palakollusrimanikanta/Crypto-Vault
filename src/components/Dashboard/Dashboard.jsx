import DashboardHeader from "../DashboardHeader/DashboardHeader";
import DashboardMainSection from "../DashboardMainSection/DashboardMainSection";
import SidebarSection from "../SidebarSection/SidebarSection";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">
      <SidebarSection />
      <DashboardMainSection />
    </div>
  );
}
