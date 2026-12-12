// A slider with our own look. The real range input lies invisible on top,
// so the mouse, touch and keyboard still work as usual.
import "./GlowSlider.css";

interface GlowSliderProps {
  value: number;
  min: number;
  max: number;
  step: number;
  label: string; // read by screen readers
  onChange: (value: number) => void;
}

function GlowSlider({
  value,
  min,
  max,
  step,
  label,
  onChange,
}: GlowSliderProps) {
  const percent = Math.min(((value - min) / (max - min)) * 100, 100);

  return (
    <div className="glow-slider">
      <div className="glow-slider-track"></div>
      <div className="glow-slider-fill" style={{ width: percent + "%" }}></div>
      <div
        className="glow-slider-knob"
        style={{ left: "calc(" + percent + "% - 13px)" }}
      ></div>
      <input
        className="glow-slider-input"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </div>
  );
}

export default GlowSlider;
