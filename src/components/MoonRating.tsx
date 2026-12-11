// MoonRating: 5 moons to rate your sleep, and a word under them.
import "./MoonRating.css";

// The word for each rating: 1 moon = "Terrible" … 5 moons = "Great"
const MOON_WORDS = ["Terrible", "Bad", "Okay", "Good", "Great"];
const MOONS = [1, 2, 3, 4, 5];

interface MoonRatingProps {
  value: number; // how many moons are chosen (0 = none yet)
  onPick: (value: number) => void; // what happens when you tap a moon
}

function MoonRating({ value, onPick }: MoonRatingProps) {
  // The word under the moons changes with the rating
  let word = "Pick 1 to 5";
  if (value > 0) {
    word = MOON_WORDS[value - 1];
  }

  return (
    <div className="moon-rating">
      <div className="moon-row">
        {MOONS.map((moon) => (
          <button
            key={moon}
            type="button"
            // every moon up to the chosen one lights up
            className={moon <= value ? "moon moon-lit" : "moon"}
            onClick={() => onPick(moon)}
            aria-label={"Rate " + moon + " out of 5: " + MOON_WORDS[moon - 1]}
            aria-pressed={moon === value}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
            </svg>
          </button>
        ))}
      </div>

      {/* key={value}: a new word = a new element, so the pop plays again */}
      <p className="moon-word" key={value}>
        {word}
      </p>
    </div>
  );
}

export default MoonRating;
