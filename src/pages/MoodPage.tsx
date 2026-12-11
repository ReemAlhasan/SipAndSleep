import { useEffect, useState } from "react";
import { getToday, saveEntry } from "../services/entries";
import { PageHeader, GlowButton, SavedMessage } from "../components/Shared";
import MoodTile from "../components/MoodTile";
import NoteBox from "../components/NoteBox";
import "./MoodPage.css";

// The five choices, from worst (score 1) to best (score 5)
const moods = [
  { emoji: "😞", label: "Terrible" },
  { emoji: "😕", label: "Bad" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😄", label: "Great" },
];

// The note can be at most 300 letters
const NOTE_MAX = 300;

// NEW: small stars that twinkle in the white light at the bottom.
// left = how far from the left (%), bottom = how high (px),
// size = how big (px), delay = when it starts to twinkle (s)
const MOOD_STARS = [
  { left: 11.7, bottom: 109, size: 5, delay: 0.8 },
  { left: 11.1, bottom: 66, size: 3, delay: 1.8 },
  { left: 24.4, bottom: 17, size: 3, delay: 2.3 },
  { left: 26.9, bottom: 69, size: 4, delay: 2.5 },
  { left: 32.7, bottom: 99, size: 3, delay: 1.5 },
  { left: 38.2, bottom: 47, size: 3, delay: 0.7 },
  { left: 42.8, bottom: 71, size: 5, delay: 0.7 },
  { left: 54.8, bottom: 35, size: 2, delay: 1.6 },
  { left: 59.1, bottom: 114, size: 3, delay: 1.2 },
  { left: 62.8, bottom: 51, size: 3, delay: 2.1 },
  { left: 74.4, bottom: 45, size: 4, delay: 1.3 },
  { left: 77.7, bottom: 73, size: 3, delay: 1.6 },
  { left: 78.6, bottom: 83, size: 3, delay: 0.5 },
  { left: 91.6, bottom: 114, size: 2, delay: 0.0 },
  { left: 96.5, bottom: 71, size: 4, delay: 0.5 },
  { left: 96.4, bottom: 98, size: 2, delay: 1.4 },
];

function MoodPage() {
  // The picked mood's score, 1 to 5. 0 = nothing picked yet.
  const [selectedMood, setSelectedMood] = useState(0);
  // NEW: the note about the day
  const [note, setNote] = useState("");
  // NEW: true when something was changed but "Save" not pressed yet
  const [hasChanges, setHasChanges] = useState(false);
  // NEW: true right after a successful save (shows "✓ Saved")
  const [isSaved, setIsSaved] = useState(false);
  // Text shown if saving fails
  const [errorMessage, setErrorMessage] = useState("");

  // When the page opens, show the mood and note already saved for today
  useEffect(() => {
    async function loadToday() {
      const today = await getToday();
      setSelectedMood(today.mood);
      setNote(today.note);
    }
    loadToday();
  }, []);

  // NEW: every change only updates the screen. Nothing is saved
  // until the user presses "Save mood" (same as Water and Sleep).
  function markChanged() {
    setHasChanges(true);
    setIsSaved(false);
  }

  function pickMood(score: number) {
    setSelectedMood(score);
    markChanged();
  }

  function changeNote(text: string) {
    setNote(text);
    markChanged();
  }

  // NEW: save the mood AND the note together
  async function saveMood() {
    setErrorMessage("");
    try {
      await saveEntry({ mood: selectedMood, note: note });
      setHasChanges(false);
      setIsSaved(true);
    } catch {
      setErrorMessage("Could not save. Please try again.");
    }
  }

  return (
    <div className="mood-page">
      <div className="mood-content">
        {/* The label and the question come from PageHeader */}
        <PageHeader label="MOOD" question="How does today feel?" color="mood" />

        {/* NEW: the 5 tiles, made with .map() */}
        <div className="mood-tiles">
          {moods.map((mood, index) => (
            <MoodTile
              key={mood.label}
              emoji={mood.emoji}
              word={mood.label}
              selected={selectedMood === index + 1}
              onPick={() => pickMood(index + 1)}
            />
          ))}
        </div>

        {/* NEW: the note about the day, max 300 letters */}
        <NoteBox value={note} maxLength={NOTE_MAX} onChange={changeNote} />

        {/* NEW: the save button, centred at the very end (same as Water) */}
        <div className="mood-save-area">
          <GlowButton
            color="mood"
            onClick={saveMood}
            disabled={!hasChanges}
            pulse={hasChanges}
          >
            Save mood
          </GlowButton>

          {hasChanges && <p className="mood-unsaved">Not saved yet</p>}

          {isSaved && <SavedMessage color="mood" />}

          {errorMessage && (
            <p className="mood-error" role="alert">
              {errorMessage}
            </p>
          )}
        </div>
      </div>

      {/* NEW: a soft, shimmering white light at the bottom (decoration) */}
      <div className="mood-light" aria-hidden="true">
        <div className="mood-light-fade"></div>
        <div className="mood-light-glow"></div>
        {/* NEW: the twinkling stars, made with .map() */}
        {MOOD_STARS.map((star, index) => (
          <span
            key={index}
            className="mood-star"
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
    </div>
  );
}

export default MoodPage;
