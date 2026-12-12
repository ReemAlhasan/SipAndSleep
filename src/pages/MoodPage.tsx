import { useEffect, useState } from "react";
import { getToday, saveEntry } from "../services/entries";
import {
  PageHeader,
  GlowButton,
  SavedMessage,
  BackHome,
} from "../components/Shared";
import { TwinkleStars } from "../components/Decorations";
import MoodTile from "../components/MoodTile";
import NoteBox from "../components/NoteBox";
import "./MoodPage.css";

// From worst (score 1) to best (score 5)
const moods = [
  { emoji: "😞", label: "Terrible" },
  { emoji: "😕", label: "Bad" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😄", label: "Great" },
];

const NOTE_MAX = 500;

function MoodPage() {
  const [selectedMood, setSelectedMood] = useState(0); // 0 = nothing picked
  const [note, setNote] = useState("");
  const [hasChanges, setHasChanges] = useState(false); // changed but not saved
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Load today's mood and note
  useEffect(() => {
    async function loadToday() {
      const today = await getToday();
      setSelectedMood(today.mood);
      setNote(today.note);
    }
    loadToday();
  }, []);

  // Changes are only shown on screen until "Save mood" is pressed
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

  // The mood and the note are saved together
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
      <BackHome color="mood" />

      <div className="mood-content">
        <PageHeader label="MOOD" question="How does today feel?" color="mood" />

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

        <NoteBox value={note} maxLength={NOTE_MAX} onChange={changeNote} />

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

      <TwinkleStars count={90} glow />
    </div>
  );
}

export default MoodPage;
