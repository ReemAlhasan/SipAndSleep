import { useEffect, useState } from "react";
import { getToday, saveEntry } from "../services/entries";
import {
  PageHeader,
  GlowButton,
  SavedMessage,
  BackHome,
} from "../components/Shared";
import { FairyLights } from "../components/Decorations";
import MoonRating from "../components/MoonRating";
import GlowSlider from "../components/GlowSlider";
import "./sleepPage.css";

function SleepPage() {
  const [hours, setHours] = useState(7.5);
  const [quality, setQuality] = useState(0);
  const [hasChanges, setHasChanges] = useState(false); // changed but not saved
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Load what is already saved for today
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

  // Changes are only shown on screen until "Save sleep" is pressed
  function markChanged() {
    setHasChanges(true);
    setIsSaved(false);
  }

  function handleHoursChange(value: number) {
    setHours(value);
    markChanged();
  }

  function handleQualityClick(value: number) {
    setQuality(value);
    markChanged();
  }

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
      <BackHome color="sleep" />

      <div className="sleep-content">
        <PageHeader
          label="SLEEP"
          question="How did you sleep last night?"
          color="sleep"
        />

        <div className="sleep-cards">
          <section className="sleep-card">
            <p className="sleep-card-label">HOURS OF SLEEP</p>
            <p className="sleep-hours">
              {hours} <span className="sleep-unit">hours</span>
            </p>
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
            <MoonRating value={quality} onPick={handleQualityClick} />
          </section>
        </div>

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

      <FairyLights />
    </div>
  );
}

export default SleepPage;
