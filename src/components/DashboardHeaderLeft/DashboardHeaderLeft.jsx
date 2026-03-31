import "./DashboardHeaderLeft.css";

export default function DashboardHeaderLeft({ title, description }) {
  return (
    <div>
      <h1>{title}</h1>
      <p className="header-subtitle">{description}</p>
    </div>
  );
}
