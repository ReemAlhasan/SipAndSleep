// ExtraBadge: the "+N extra" bubble next to the shelf after 8 glasses.
import "./ExtraBadge.css";

interface ExtraBadgeProps {
  count: number; // how many glasses over the goal
}

function ExtraBadge({ count }: ExtraBadgeProps) {
  return (
    <div className="extra-badge">
      <span className="extra-badge-number">+{count}</span>
      <span className="extra-badge-text">extra</span>
    </div>
  );
}

export default ExtraBadge;
