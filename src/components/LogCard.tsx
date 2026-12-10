import { Link } from "react-router";

// Props: what is sent into the component, like Card in React part 1.
interface LogCardProps {
  label: string; // e.g. "Water"
  status: string; // today's value, e.g. "4 glasses · 1 L"
  path: string; // where the card leads, e.g. "/water"
  icon: string; // the picture shown at the top
  color: string; // the card's color: "water", "sleep" or "mood"
}

// A card on Home. Written once, used three times.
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
