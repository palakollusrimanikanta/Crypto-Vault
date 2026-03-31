import "./App.css";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import MobileMenuToggle from "./components/MobileMenuToggle/MobileMenuToggle.jsx";
import SidebarOverlay from "./components/SidebarOverlay/SidebarOverlay.jsx";

function App() {
  return (
    <>
      <MobileMenuToggle />
      <SidebarOverlay />
      <Dashboard />
    </>
  );
}

export default App;
