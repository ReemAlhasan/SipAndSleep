import { useState } from "react";
import "./AboutUs.css";

function AboutUsModal() {
  // true = the pop-up is showing, false = it's hidden
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className="navbar-button" onClick={() => setIsOpen(true)}>
        About Us
      </button>

      {isOpen && (
        <>
          {/* The dark background. Clicking it closes the pop-up. */}
          <div className="modal-overlay" onClick={() => setIsOpen(false)}></div>

          {/* The white box */}
          <div className="modal-box">
            <button className="modal-x" onClick={() => setIsOpen(false)}>
              X
            </button>

            <h2>About Sip &amp; Sleep</h2>

            <h3>What is Sip &amp; Sleep?</h3>
            <p>
              Sip &amp; Sleep helps you keep track of three simple habits: how
              much water you drink, how you sleep and how you feel. Logging your
              day takes less than a minute.
            </p>

            <h3>How to use it</h3>
            <p>
              Start on Home and log your water, sleep and mood. Today&apos;s
              Summary shows how your day is going, and History shows your last
              days, your averages and how they change over the week.
            </p>

            <button className="modal-got-it" onClick={() => setIsOpen(false)}>
              Got it
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default AboutUsModal;
