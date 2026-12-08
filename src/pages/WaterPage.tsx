import { useState } from "react";
import { Link } from "react-router";
import "./WaterPage.css";

function WaterPage() {
  // Track the number of water glasses
  const [glasses, setGlasses] = useState(4);
  const [message, setMessage] = useState("");

  // Convert glasses to liters (250 ml per glass)
  const liters = glasses * 0.25;

  // Add one glass
  function addGlass() {
    setGlasses(glasses + 1);
    setMessage("1 glass (250 ml) added.");
  }

  // Remove one glass
  function removeGlass() {
    if (glasses > 0) {
      setGlasses(glasses - 1);
      setMessage("1 glass (250 ml) removed.");
    }
  }

  return (
    <section className="water-page">
      <div className="water-content">
        <Link to="/" className="water-back">
          ← Back To Home
        </Link>

        <h1>Water Today</h1>

        <div className="water-card">
          <h2 aria-live="polite">
            {glasses} glasses · {liters} liter
          </h2>

          {/* Display one icon per glass */}
          <div className="water-glasses" aria-hidden="true">
            {Array.from({ length: glasses }).map((_, index) => (
              <span key={index} className="water-glass" />
            ))}
          </div>

          {/* Buttons to update water intake */}
          <div className="water-actions">
            <button
              className="water-button water-remove"
              onClick={removeGlass}
              disabled={glasses === 0}
            >
              - 1 glass
            </button>

            <button className="water-button water-add" onClick={addGlass}>
              + 1 glass
            </button>
          </div>

          <p className="water-info">One glass = 250 ml</p>
        </div>

        {/* Show confirmation after an update */}
        {message && (
          <section className="water-feedback" role="status">
            <h3>✓ Updated!</h3>

            <p>
              {message} Today: {glasses} glasses - {liters} liter.
            </p>

            <button
              className="water-button water-remove"
              onClick={removeGlass}
              disabled={glasses === 0}
            >
              - 1 glass
            </button>

            <Link to="/" className="water-back">
              Back to Home
            </Link>
          </section>
        )}
      </div>
    </section>
  );
}

export default WaterPage;
