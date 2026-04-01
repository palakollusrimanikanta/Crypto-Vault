import "./App.css";
import Dashboard from "./components/SidebarMenuController/SidebarMenuController.jsx";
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
