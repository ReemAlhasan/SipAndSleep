// GlowSlider: a glowing slider. The real <input type="range"> lies on top
// but is invisible, so mouse, touch and keyboard all still work.
import "./GlowSlider.css";

interface GlowSliderProps {
  value: number; // the number right now
  min: number; // the lowest number
  max: number; // the highest number
  step: number; // how much one move changes the number
  label: string; // read out by screen readers
  onChange: (value: number) => void; // what happens when you slide
}

function GlowSlider({
  value,
  min,
  max,
  step,
  label,
  onChange,
}: GlowSliderProps) {
  // How far along the slider is, in percent (never more than 100)
  const percent = Math.min(((value - min) / (max - min)) * 100, 100);

  return (
    <div className="glow-slider">
      {/* 1) the soft, light purple track */}
      <div className="glow-slider-track"></div>
      {/* 2) the dark, shiny purple part that fills up */}
      <div className="glow-slider-fill" style={{ width: percent + "%" }}></div>
      {/* 3) the glowing knob */}
      <div
        className="glow-slider-knob"
        style={{ left: "calc(" + percent + "% - 13px)" }}
      ></div>
      {/* 4) the real slider, invisible, on top of everything */}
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
