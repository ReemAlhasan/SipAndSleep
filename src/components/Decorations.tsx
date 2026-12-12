// Decorations: the moving things at the bottom of the pages.
// They are just decoration, so screen readers skip them (aria-hidden).
// Used like this:  <FairyLights />  or  <TwinkleStars count={60} />
import "./Decorations.css";

// ---------- 1. FairyLights: a wire with twinkling lights (Sleep, Log in) ----------

// One object per light: bottom = how high it hangs (px),
// delay = when it starts to twinkle (s)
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

export function FairyLights() {
  return (
    <div className="fairy-lights" aria-hidden="true">
      {/* the thin, curved wire */}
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

// ---------- 2. TwinkleStars: small stars, more and bigger at the bottom (Today, Mood) ----------

// A small math trick. It gives a number between 0 and 1 that looks
// random, but is the same every time for the same n (so the stars never jump).
function fakeRandom(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x); // keep only the part after the decimal point
}

interface Star {
  left: number; // % from the left
  bottom: number; // px from the bottom
  size: number; // px
  delay: number; // s
}

interface TwinkleStarsProps {
  count: number; // how many stars
  glow?: boolean; // true = a soft white light behind the stars (Mood)
}

export function TwinkleStars({ count, glow = false }: TwinkleStarsProps) {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    // Left to right: the width is cut into narrow strips, one star in each,
    // a little to the left or right inside its strip. No empty corners.
    const left = ((i + fakeRandom(i + 1)) / count) * 100;

    // Height: t × t makes most stars land near the bottom, a few higher up
    const t = fakeRandom(i + 101);
    const bottom = 4 + t * t * 120;

    // Bigger stars at the bottom, smaller and smaller higher up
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
      {/* The soft white light (only when glow is true) */}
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
