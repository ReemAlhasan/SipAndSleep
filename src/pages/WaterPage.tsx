import { useEffect, useState } from "react";
import { getToday, saveEntry } from "../services/entries";
import {
  PageHeader,
  GlowButton,
  SavedMessage,
  BackHome,
} from "../components/Shared";
import WaterGlass from "../components/WaterGlass";
import ExtraBadge from "../components/ExtraBadge";
import "./WaterPage.css";

// The daily goal: 8 glasses = 2 liters (1 glass = 250 ml)
const GOAL = 8;

// One number for each glass on the shelf (8 glasses)
const GLASS_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7];

function WaterPage() {
  // Glasses today. Starts at 0, then the real number is loaded.
  const [glasses, setGlasses] = useState(0);
  // NEW: true when + or − was pressed but "Save" not yet
  const [hasChanges, setHasChanges] = useState(false);
  // NEW: true right after a successful save (shows "✓ Saved")
  const [isSaved, setIsSaved] = useState(false);
  // Text shown if saving fails
  const [errorMessage, setErrorMessage] = useState("");

  // When the page opens, show today's saved glasses
  useEffect(() => {
    async function loadToday() {
      const today = await getToday();
      setGlasses(today.water);
    }
    loadToday();
  }, []);

  // 1 glass = 250 ml = 0.25 liters
  const liters = glasses * 0.25;

  // Glasses left until the goal, and glasses over the goal
  const glassesLeft = Math.max(GOAL - glasses, 0);
  const extraGlasses = Math.max(glasses - GOAL, 0);
  // true when the goal (8 glasses) is reached
  const goalReached = glasses >= GOAL;

  // The small text under the big number
  let goalText = glassesLeft + " to go to your 2 L goal";
  if (glassesLeft === 0 && extraGlasses === 0) {
    goalText = "goal reached, well done!";
  } else if (glassesLeft === 0) {
    goalText = "goal reached + " + extraGlasses + " extra!";
  }

  // NEW: + and − only change the number on the screen.
  // Nothing is saved until the user presses "Save water".
  function changeGlasses(newTotal: number) {
    setGlasses(newTotal);
    setHasChanges(true);
    setIsSaved(false);
  }

  // Add one glass
  function addGlass() {
    changeGlasses(glasses + 1);
  }

  // Remove one glass (never below 0)
  function removeGlass() {
    if (glasses > 0) {
      changeGlasses(glasses - 1);
    }
  }

  // NEW: save today's total when the user presses "Save water"
  async function saveWater() {
    setErrorMessage("");
    try {
      await saveEntry({ water: glasses });
      setHasChanges(false);
      setIsSaved(true);
    } catch {
      setErrorMessage("Could not save. Please try again.");
    }
  }

  return (
    <div className="water-page">
      {/* NEW: a way back to Home */}
      <BackHome color="water" />
      <div className="water-content">
        {/* NEW: the label and the question come from PageHeader */}
        <PageHeader
          label="WATER"
          question="How much have you sipped today?"
          color="water"
        />

        {/* NEW: the 8 glasses standing on a glowing shelf */}
        <div className="water-shelf-area">
          <div className="water-glasses">
            {GLASS_SLOTS.map((slot) => (
              <WaterGlass
                key={slot}
                filled={slot < glasses}
                isNext={slot === glasses}
                goalReached={goalReached}
                onAdd={addGlass}
              />
            ))}
            {extraGlasses > 0 && <ExtraBadge count={extraGlasses} />}
          </div>
          <div
            className={
              goalReached ? "water-shelf water-shelf-glow" : "water-shelf"
            }
          ></div>
        </div>

        <p className="water-caption">
          <span className="water-accent">1 glass = 250 ml</span> · goal: 8
          glasses (2 L)
          {!goalReached && " · tap the glowing glass to add"}
        </p>

        {/* The number on the left, + and − on the right */}
        <div className="water-bottom">
          <div>
            <p className="water-count" aria-live="polite">
              {glasses} <span className="water-count-small">glasses today</span>
            </p>
            <p className="water-goal">
              <span className="water-accent">{liters} L</span> · {goalText}
            </p>
          </div>

          <div className="water-buttons">
            <GlowButton
              color="water"
              variant="outline"
              onClick={removeGlass}
              disabled={glasses === 0}
            >
              − 1 glass
            </GlowButton>
            <GlowButton color="water" onClick={addGlass}>
              + 1 glass
            </GlowButton>
          </div>
        </div>

        {/* NEW: the save button, centred at the very end (same on every page) */}
        <div className="water-save-area">
          <GlowButton
            color="water"
            onClick={saveWater}
            disabled={!hasChanges}
            pulse={hasChanges}
          >
            Save water
          </GlowButton>

          {hasChanges && <p className="water-unsaved">Not saved yet</p>}

          {isSaved && <SavedMessage color="water" />}

          {errorMessage && (
            <p className="water-error" role="alert">
              {errorMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default WaterPage;
