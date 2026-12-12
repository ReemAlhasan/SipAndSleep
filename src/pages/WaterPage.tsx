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

// Daily goal: 8 glasses = 2 liters
const GOAL = 8;
const GLASS_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7];

function WaterPage() {
  const [glasses, setGlasses] = useState(0);
  const [hasChanges, setHasChanges] = useState(false); // changed but not saved
  const [isSaved, setIsSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Load today's number of glasses when the page opens
  useEffect(() => {
    async function loadToday() {
      const today = await getToday();
      setGlasses(today.water);
    }
    loadToday();
  }, []);

  const liters = glasses * 0.25; // 1 glass = 250 ml
  const glassesLeft = Math.max(GOAL - glasses, 0);
  const extraGlasses = Math.max(glasses - GOAL, 0);
  const goalReached = glasses >= GOAL;

  let goalText = glassesLeft + " to go to your 2 L goal";
  if (glassesLeft === 0 && extraGlasses === 0) {
    goalText = "goal reached, well done!";
  } else if (glassesLeft === 0) {
    goalText = "goal reached + " + extraGlasses + " extra!";
  }

  // The buttons only change the number on screen.
  // Nothing is stored until the user presses "Save water".
  function changeGlasses(newTotal: number) {
    setGlasses(newTotal);
    setHasChanges(true);
    setIsSaved(false);
  }

  function addGlass() {
    changeGlasses(glasses + 1);
  }

  function removeGlass() {
    if (glasses > 0) {
      changeGlasses(glasses - 1);
    }
  }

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
      <BackHome color="water" />

      <div className="water-content">
        <PageHeader
          label="WATER"
          question="How much have you sipped today?"
          color="water"
        />

        {/* Eight glasses on a shelf */}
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
