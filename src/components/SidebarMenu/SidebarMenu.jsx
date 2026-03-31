import "./SidebarMenu.css";

export default function SidebarMenu(props) {
  return (
    <nav className="nav-section">
      <div className="nav-label">{props.sectionTitle}</div>
      {props.children}
    </nav>
  );
}
