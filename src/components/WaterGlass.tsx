// WaterGlass: one tumbler glass on the water shelf.
import "./WaterGlass.css";

interface WaterGlassProps {
  filled: boolean; // true = this glass has water in it
  isNext: boolean; // true = the next empty glass (it glows and can be tapped)
  goalReached: boolean; // true = 8 glasses or more (every glass glows)
  onAdd: () => void; // what happens when you tap the next glass
}

function WaterGlass({ filled, isNext, goalReached, onAdd }: WaterGlassProps) {
  // 1) The next empty glass is a button you can tap to add a glass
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

  // 2) All the other glasses: full or empty
  let className = "water-glass";
  if (goalReached) {
    className = className + " water-glass-glow";
  }

  return (
    <div className={className} aria-hidden="true">
      {filled && (
        <div className="water-glass-water">
          {/* A small wave on top of the water. It is twice as wide
              as the glass and slides left, so it never ends. */}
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
