import { useEffect, useState } from "react";
import { getToday, saveEntry } from "../services/entries";
import {
  PageHeader,
  GlowButton,
  SavedMessage,
  BackHome,
} from "../components/Shared";
import MoonRating from "../components/MoonRating";
import GlowSlider from "../components/GlowSlider";
import "./sleepPage.css";
import { FairyLights } from "../components/Decorations";

function SleepPage() {
  const [hours, setHours] = useState(7.5);
  const [quality, setQuality] = useState(0);
  // NEW: true when something was changed but "Save" not pressed yet
  const [hasChanges, setHasChanges] = useState(false);
  // NEW: true right after a successful save (shows "✓ Saved")
  const [isSaved, setIsSaved] = useState(false);
  // Text shown if saving fails
  const [errorMessage, setErrorMessage] = useState("");

  // When the page opens, show what is already saved for today
  useEffect(() => {
    async function loadToday() {
      const today = await getToday();
      if (today.sleepHours > 0) {
        setHours(today.sleepHours);
      }
      setQuality(today.sleepQuality);
    }
    loadToday();
  }, []);

  // NEW: every change only updates the screen. Nothing is saved
  // until the user presses "Save sleep" (same as the Water page).
  function markChanged() {
    setHasChanges(true);
    setIsSaved(false);
  }

  // NEW: GlowSlider gives us the number directly (no event)
  function handleHoursChange(value: number) {
    setHours(value);
    markChanged();
  }

  function handleQualityClick(value: number) {
    setQuality(value);
    markChanged();
  }

  // Save to the database when the user presses "Save sleep"
  async function handleSave() {
    setErrorMessage("");
    try {
      await saveEntry({ sleepHours: hours, sleepQuality: quality });
      setHasChanges(false);
      setIsSaved(true);
    } catch {
      setErrorMessage("Could not save. Please try again.");
    }
  }

  return (
    <div className="sleep-page">
      {/* NEW: a way back to Home */}
      <BackHome color="sleep" />
      <div className="sleep-content">
        {/* NEW: the label and the question come from PageHeader */}
        <PageHeader
          label="SLEEP"
          question="How did you sleep last night?"
          color="sleep"
        />

        {/* A row box around the two cards, so they sit side by side */}
        <div className="sleep-cards">
          <section className="sleep-card">
            <p className="sleep-card-label">HOURS OF SLEEP</p>
            <p className="sleep-hours">
              {hours} <span className="sleep-unit">hours</span>
            </p>
            {/* NEW: the glowing slider, 0 to 12 hours, half an hour per step */}
            <GlowSlider
              value={hours}
              min={0}
              max={24}
              step={0.5}
              label="Hours of sleep"
              onChange={handleHoursChange}
            />
            <div className="sleep-slider-ends">
              <span>0 h</span>
              <span>24 h</span>
            </div>
          </section>

          <section className="sleep-card">
            <p className="sleep-card-label">RATE YOUR SLEEP</p>
            {/* NEW: 5 moons instead of emojis. The word changes with the rating */}
            <MoonRating value={quality} onPick={handleQualityClick} />
          </section>
        </div>

        {/* NEW: the save button, centred at the very end (same as Water) */}
        <div className="sleep-save-area">
          <GlowButton
            color="sleep"
            onClick={handleSave}
            disabled={!hasChanges}
            pulse={hasChanges}
          >
            Save sleep
          </GlowButton>

          {hasChanges && <p className="sleep-unsaved">Not saved yet</p>}

          {isSaved && <SavedMessage color="sleep" />}

          {errorMessage && (
            <p className="sleep-error" role="alert">
              {errorMessage}
            </p>
          )}
        </div>
      </div>

      {/* Fairy lights along the bottom (just decoration) */}
      <FairyLights />
    </div>
  );
}

export default SleepPage;
