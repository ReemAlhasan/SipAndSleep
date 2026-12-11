import { useEffect, useState } from "react"; // NEW
import { Link } from "react-router";
import { getToday } from "../services/entries"; // NEW
import type { DayEntry } from "../types"; // NEW
import "./TodayPage.css";

const moods = [
  { emoji: "😞", label: "Terrible" },
  { emoji: "😕", label: "Bad" },
  { emoji: "😐", label: "Okay" },
  { emoji: "🙂", label: "Good" },
  { emoji: "😄", label: "Great" },
];

// Today's date, e.g. "Wednesday, November 18"
const date = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
});

function TodayPage() {
  // NEW: today's saved values. null = still loading
  const [today, setToday] = useState<DayEntry | null>(null);

  // NEW: when the page opens, get today's values from the database
  useEffect(() => {
    async function loadToday() {
      const savedDay = await getToday();
      setToday(savedDay);
    }
    loadToday();
  }, []);

  // NEW: show this until the data has arrived
  if (today === null) {
    return (
      <div className="today-page">
        <p className="today-date">Loading…</p>
      </div>
    );
  }

  // NEW: the same names as before, so the rest of the page works as it is
  const glasses = today.water;
  const sleepHours = today.sleepHours;
  const mood = today.mood;

  return (
    <div className="today-page">
      <p className="today-date">{date}</p>
      <h1 className="today-title">Today's summary</h1>

      <div className="today-cards">
        <section className="today-card">
          <h2 className="today-label">Water</h2>
          <p className="today-value">{glasses} / 8 glasses</p>

          {/* NEW: no water yet = button, some water = the bar */}
          {glasses === 0 ? (
            <Link to="/water">Log water</Link>
          ) : (
            <div className="today-bar">
              <div
                className="today-bar-fill"
                style={{ width: (glasses / 8) * 100 + "%" }}
              ></div>
            </div>
          )}
        </section>

        <section className="today-card">
          <h2 className="today-label">Sleep</h2>
          <p className="today-value">
            {sleepHours === 0 ? "Not logged yet" : sleepHours + " hours"}
          </p>

          {sleepHours === 0 && <Link to="/sleep">Log sleep</Link>}
        </section>

        <section className="today-card">
          <h2 className="today-label">Mood</h2>
          <p className="today-value">
            {mood === 0
              ? "Not logged yet"
              : moods[mood - 1].emoji + " " + moods[mood - 1].label}
          </p>

          {mood === 0 && <Link to="/mood">Log mood</Link>}
        </section>
      </div>
    </div>
  );
}

export default TodayPage;
