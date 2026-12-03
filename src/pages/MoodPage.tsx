import { useEffect, useState } from "react"; // NEW: useEffect
import { getToday, saveEntry } from "../services/entries"; // NEW
import "./MoodPage.css";

// The five choices, from worst (score 1) to best (score 5)
const moods = [
  { emoji: "😞", label: "Bad" },
  { emoji: "😕", label: "Meh" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😄", label: "Great" },
];

function Mood() {
  // The picked mood's score, 1 to 5. 0 = nothing picked yet.
  const [selectedMood, setSelectedMood] = useState(0);

  // true = show the "Saved ✓" message
  const [isSaved, setIsSaved] = useState(false);
  // NEW: text shown if saving fails
  const [errorMessage, setErrorMessage] = useState("");

  // NEW: when the page opens, show the mood already saved for today
  useEffect(() => {
    async function loadToday() {
      const today = await getToday();
      setSelectedMood(today.mood);
    }
    loadToday();
  }, []);

  function pickMood(score: number) {
    setSelectedMood(score);
    setIsSaved(false);
  }
  // NEW: really save to the database, then show "Saved ✓"
  async function saveMood() {
    setErrorMessage("");
    try {
      await saveEntry({ mood: selectedMood });
      setIsSaved(true);
    } catch {
      setErrorMessage("Could not save. Please try again.");
    }
  }

  return (
    <div className="mood-page">
      <h1 className="mood-title">How does today feel?</h1>

      {/* The light card, like the MOOD card on the moodboard */}
      <div className="mood-card">
        <p className="mood-card-label">Mood</p>

        <div className="mood-choices">
          {moods.map((mood, index) => (
            <button
              key={mood.label}
              className={
                selectedMood === index + 1
                  ? "mood-button selected"
                  : "mood-button"
              }
              onClick={() => pickMood(index + 1)}
            >
              <span className="mood-face">{mood.emoji}</span>
              {mood.label}
            </button>
          ))}
        </div>

        <div className="mood-save">
          {isSaved && <p className="mood-saved">Saved ✓</p>}
          {errorMessage && <p role="alert">{errorMessage}</p>}

          <button
            className="mood-save-button"
            onClick={saveMood}
            disabled={selectedMood === 0}
          >
            Save mood
          </button>
        </div>
      </div>
    </div>
  );
}

export default Mood;
