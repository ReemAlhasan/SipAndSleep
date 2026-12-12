import { useEffect, useState } from "react";
import { getToday, saveEntry } from "../services/entries";
import {
  PageHeader,
  GlowButton,
  SavedMessage,
  BackHome,
} from "../components/Shared";
import MoodTile from "../components/MoodTile";
import NoteBox from "../components/NoteBox";
import "./MoodPage.css";
import { TwinkleStars } from "../components/Decorations";

// The five choices, from worst (score 1) to best (score 5)
const moods = [
  { emoji: "😞", label: "Terrible" },
  { emoji: "😕", label: "Bad" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😄", label: "Great" },
];

// The note can be at most 500 letters
const NOTE_MAX = 500;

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
      {/* NEW: a way back to Home */}
      <BackHome color="mood" />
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
      <TwinkleStars count={90} glow={true} />
    </div>
  );
}

export default MoodPage;
