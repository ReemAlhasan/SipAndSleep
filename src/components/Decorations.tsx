// Animated decorations at the bottom of some pages.
// aria-hidden because they are only decoration.
import "./Decorations.css";

// Height (px) and animation delay (s) for each light on the wire
const LIGHTS = [
  { bottom: 92, delay: 2.2 },
  { bottom: 74, delay: 1.3 },
  { bottom: 65, delay: 0.5 },
  { bottom: 66, delay: 1.6 },
  { bottom: 77, delay: 1.2 },
  { bottom: 95, delay: 1.4 },
  { bottom: 106, delay: 0.1 },
  { bottom: 110, delay: 1.7 },
  { bottom: 106, delay: 0.4 },
  { bottom: 95, delay: 0.2 },
  { bottom: 77, delay: 2.3 },
  { bottom: 64, delay: 2.0 },
  { bottom: 60, delay: 1.5 },
  { bottom: 65, delay: 0.6 },
  { bottom: 76, delay: 0.0 },
  { bottom: 95, delay: 1.7 },
  { bottom: 108, delay: 2.6 },
  { bottom: 116, delay: 0.7 },
  { bottom: 117, delay: 0.8 },
  { bottom: 111, delay: 2.0 },
];

// A wire with twinkling lights (Sleep and Log in)
export function FairyLights() {
  return (
    <div className="fairy-lights" aria-hidden="true">
      <svg
        className="fairy-wire"
        viewBox="0 0 1280 150"
        preserveAspectRatio="none"
      >
        <path d="M0 40 Q160 110 320 60 T640 60 T960 60 T1280 40" />
      </svg>
      {LIGHTS.map((light, index) => (
        <span
          key={index}
          className="fairy-light"
          style={{
            left: 2.5 + index * 5 + "%",
            bottom: light.bottom + "px",
            animationDelay: light.delay + "s",
          }}
        ></span>
      ))}
    </div>
  );
}

// Gives a number between 0 and 1 that looks random but is always the same
// for the same n, so the stars stay in the same place when the page reloads.
function fakeRandom(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

interface Star {
  left: number;
  bottom: number;
  size: number;
  delay: number;
}

interface TwinkleStarsProps {
  count: number;
  glow?: boolean; // adds a soft white light behind the stars
}

// Twinkling stars, more and bigger at the bottom (Today and Mood)
export function TwinkleStars({ count, glow = false }: TwinkleStarsProps) {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    // One star in each narrow strip of the width, so there are no gaps
    const left = ((i + fakeRandom(i + 1)) / count) * 100;
    // t * t puts most of the stars close to the bottom
    const t = fakeRandom(i + 101);
    const bottom = 4 + t * t * 120;

    let size = 2;
    if (bottom < 35) {
      size = 4;
    } else if (bottom < 75) {
      size = 3;
    }

    stars.push({ left, bottom, size, delay: fakeRandom(i + 201) * 2.6 });
  }

  return (
    <div className="twinkle-stars" aria-hidden="true">
      {glow && <div className="twinkle-fade"></div>}
      {glow && <div className="twinkle-glow"></div>}
      {stars.map((star, index) => (
        <span
          key={index}
          className="twinkle-star"
          style={{
            left: star.left + "%",
            bottom: star.bottom + "px",
            width: star.size + "px",
            height: star.size + "px",
            animationDelay: star.delay + "s",
          }}
        ></span>
      ))}
    </div>
  );
}
