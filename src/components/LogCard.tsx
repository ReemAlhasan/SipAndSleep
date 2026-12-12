import { Link } from "react-router";

interface LogCardProps {
  label: string;
  status: string; // today's value, e.g. "4 glasses · 1 L"
  path: string;
  icon: string;
  color: string; // "water", "sleep" or "mood"
}

// One of the three cards on the home page
function LogCard({ label, status, path, icon, color }: LogCardProps) {
  return (
    <Link to={path} className={"card card-" + color}>
      <img src={icon} alt="" className="card-icon" />
      <h2 className="card-label">{label}</h2>
      <p className="card-status">{status}</p>
      <p className="card-action">Log {label.toLowerCase()} →</p>
    </Link>
  );
}

export default LogCard;
