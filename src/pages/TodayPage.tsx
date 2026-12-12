import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getToday } from "../services/entries";
import type { DayEntry } from "../types";
import { PageHeader } from "../components/Shared";
import "./TodayPage.css";
import { TwinkleStars } from "../components/Decorations";

// The same faces and words as on the Mood page (score 1 to 5)
const moods = [
  { emoji: "😞", label: "Terrible" },
  { emoji: "😕", label: "Bad" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😄", label: "Great" },
];

// The same words as under the moons on the Sleep page
const sleepWords = ["Terrible", "Bad", "Okay", "Good", "Great"];

// The water goal: 8 glasses = 2 liters
const GOAL = 8;

// Today's date, e.g. "Friday, December 11"
const date = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

// The small arrow in the corner of each card = "you can click this"
function CornerArrow() {
  return (
    <span className="today-arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </span>
  );
}

function TodayPage() {
  // Today's saved values. null = still loading
  const [today, setToday] = useState<DayEntry | null>(null);

  // When the page opens, get today's values from the database
  useEffect(() => {
    async function loadToday() {
      const savedDay = await getToday();
      setToday(savedDay);
    }
    loadToday();
  }, []);

  // Show this until the data has arrived
  if (today === null) {
    return (
      <div className="today-page">
        <p className="today-loading">Loading…</p>
      </div>
    );
  }

  // ---------- Water ----------
  const glasses = today.water;
  const liters = glasses * 0.25;
  const glassesLeft = Math.max(GOAL - glasses, 0);
  let waterText = liters + " L · " + glassesLeft + " glasses to go";
  if (glasses === 0) {
    waterText = "Not logged yet";
  } else if (glassesLeft === 0) {
    waterText = liters + " L · goal reached!";
  }

  // ---------- Sleep ----------
  const hours = today.sleepHours;
  const quality = today.sleepQuality; // 1-5, 0 = not rated
  let sleepWord = "Not rated yet";
  if (quality > 0) {
    sleepWord = sleepWords[quality - 1];
  }

  // ---------- Mood ----------
  const mood = today.mood; // 1-5, 0 = not logged
  let moodWord = "Not logged yet";
  if (mood > 0) {
    moodWord = moods[mood - 1].label;
  }

  return (
    <div className="today-page">
      {/* The twinkling stars at the bottom (a component) */}
      <TwinkleStars count={70} />

      <PageHeader label="TODAY'S SUMMARY" question={date} color="water" />

      {/* The three cards. Each card is a Link: click it to change that part */}
      <div className="today-cards">
        <Link to="/water" className="today-card today-card-water">
          <CornerArrow />
          <p className="today-label">WATER</p>
          <p className="today-value">
            {glasses} <span className="today-unit">/ 8 glasses</span>
          </p>
          {/* The bar fills up: 8 glasses = 100% */}
          <div className="today-bar">
            <div
              className="today-bar-fill"
              style={{ width: Math.min((glasses / GOAL) * 100, 100) + "%" }}
            ></div>
          </div>
          <p className="today-small">{waterText}</p>
        </Link>

        <Link to="/sleep" className="today-card today-card-sleep">
          <CornerArrow />
          <p className="today-label">SLEEP</p>
          <p className="today-value">
            {hours === 0 ? "–" : hours}{" "}
            <span className="today-unit">hours</span>
          </p>
          {/* 24 hours = 100%, the same as the slider on the Sleep page */}
          <div className="today-bar">
            <div
              className="today-bar-fill"
              style={{ width: (hours / 24) * 100 + "%" }}
            ></div>
          </div>
          {/* 5 small moons: the chosen number of them light up */}
          <div className="today-moons">
            {[1, 2, 3, 4, 5].map((moon) => (
              <svg
                key={moon}
                className={moon <= quality ? "today-moon lit" : "today-moon"}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" />
              </svg>
            ))}
            <span className="today-small">{sleepWord}</span>
          </div>
        </Link>

        <Link to="/mood" className="today-card today-card-mood">
          <CornerArrow />
          <p className="today-label">MOOD</p>
          <p className="today-value">{moodWord}</p>
          {/* 5 small faces: the chosen one is gold */}
          <div className="today-faces">
            {moods.map((face, index) => (
              <span
                key={face.label}
                className={
                  index + 1 === mood ? "today-face chosen" : "today-face"
                }
                aria-hidden="true"
              >
                {face.emoji}
              </span>
            ))}
          </div>
        </Link>
      </div>

      {/* The note: also a Link, to write more on the Mood page */}
      <Link to="/mood" className="today-note">
        <CornerArrow />
        <div className="today-note-top">
          <p className="today-label">
            <svg className="today-pen" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
            </svg>
            NOTE ABOUT YOUR DAY
          </p>
          <p className="today-small">{today.note.length} / 300</p>
        </div>
        <p
          className={
            today.note === "" ? "today-note-text empty" : "today-note-text"
          }
        >
          {today.note === ""
            ? "No note yet. Tap here to write one."
            : today.note}
        </p>
      </Link>
    </div>
  );
}

export default TodayPage;
