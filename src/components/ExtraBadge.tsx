// Shows how many glasses over the goal, e.g. "+2 extra"
import "./ExtraBadge.css";

function ExtraBadge({ count }: { count: number }) {
  return (
    <div className="extra-badge">
      <span className="extra-badge-number">+{count}</span>
      <span className="extra-badge-text">extra</span>
    </div>
  );
}

export default ExtraBadge;
