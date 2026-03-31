import "./CardHeader.css";

export default function CardHeader({ cardTitle, children }) {
  return (
    <div className="card-header">
      <h2 className="card-title">{cardTitle}</h2>
      {children}
    </div>
  );
}
