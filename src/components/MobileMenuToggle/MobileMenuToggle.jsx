import "./MobileMenuToggle.css";
export default function MobileMenuToggle() {
  return (
    <button
      className="mobile-menu-toggle"
      id="mobileMenuToggle"
      aria-label="Toggle menu"
    >
      <div className="hamburger">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </button>
  );
}
