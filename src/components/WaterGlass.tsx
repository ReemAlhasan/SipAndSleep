// One glass on the water shelf
import "./WaterGlass.css";

interface WaterGlassProps {
  filled: boolean;
  isNext: boolean; // the next empty glass, which can be clicked
  goalReached: boolean;
  onAdd: () => void;
}

function WaterGlass({ filled, isNext, goalReached, onAdd }: WaterGlassProps) {
  if (isNext) {
    return (
      <button
        type="button"
        className="water-glass water-glass-next"
        onClick={onAdd}
        aria-label="Add one glass"
      >
        +
      </button>
    );
  }

  let className = "water-glass";
  if (goalReached) {
    className += " water-glass-glow";
  }

  return (
    <div className={className} aria-hidden="true">
      {filled && (
        <div className="water-glass-water">
          {/* The wave is twice as wide as the glass and slides to the left */}
          <svg
            className="water-glass-wave"
            viewBox="0 0 200 40"
            preserveAspectRatio="none"
          >
            <path d="M0 20 Q25 8 50 20 T100 20 T150 20 T200 20 V40 H0Z" />
          </svg>
        </div>
      )}
      <div className="water-glass-shine"></div>
    </div>
  );
}

export default WaterGlass;
