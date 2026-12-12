import { useEffect, useState } from "react";
import { Link } from "react-router";
import { deleteEntry, getAllDays } from "../services/entries";
import type { DayEntry } from "../types";
import "./HistoryPage.css";

// Same faces as on the Mood page, score 1 to 5
const moods = ["😞", "😕", "😐", "🙂", "😄"];

const waterGoal = 8; // glasses per day

// Date -> "2026-12-03", the same format as in the database
function toDateText(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// "This week" = today and the 6 days before
const weekStartDate = new Date();
weekStartDate.setDate(weekStartDate.getDate() - 6);
const weekStart = toDateText(weekStartDate);

// "2026-12-03" -> "Thu, Dec 3"
function formatDate(dateText: string): string {
  const [year, month, day] = dateText.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

// Average with one decimal. Days with 0 were not logged, so they are skipped.
function average(numbers: number[]): number {
  const logged = numbers.filter((number) => number > 0);
  if (logged.length === 0) {
    return 0;
  }
  const total = logged.reduce((sum, number) => sum + number, 0);
  return Math.round((total / logged.length) * 10) / 10;
}

// ---------- Bar chart (used for both water and sleep) ----------

interface Bar {
  label: string; // e.g. "Thu"
  value: number;
}

interface BarChartProps {
  title: string;
  bars: Bar[];
  max: number; // this value gives a full bar
  unit: string; // e.g. "glasses" or "h"
}

function BarChart({ title, bars, max, unit }: BarChartProps) {
  return (
    <div className="history-card">
      <p className="history-label">{title}</p>

      <div className="history-chart">
        {bars.map((bar) => (
          <div className="history-bar-column" key={bar.label}>
            <span className="history-bar-value">{bar.value}</span>

            <div className="history-bar-track">
              <div
                className="history-bar"
                style={{ height: Math.min((bar.value / max) * 100, 100) + "%" }}
                title={bar.value + " " + unit}
              ></div>
            </div>

            <span className="history-bar-label">{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HistoryPage() {
  const [period, setPeriod] = useState<"week" | "all">("week");
  const [days, setDays] = useState<DayEntry[]>([]); // newest first
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [openDate, setOpenDate] = useState(""); // the day whose note is open

  // All days are loaded once. The tabs only choose which of them to show,
  // so nothing has to load again when you switch.
  useEffect(() => {
    async function loadDays() {
      try {
        setDays(await getAllDays());
      } catch {
        setErrorMessage("Could not load your history. Please try again.");
      }
      setLoading(false);
    }
    loadDays();
  }, []);

  // Opens the note, or closes it if it is already open
  function toggleNote(date: string) {
    if (openDate === date) {
      setOpenDate("");
    } else {
      setOpenDate(date);
    }
  }

  async function handleDelete(date: string) {
    const sure = window.confirm(
      "Delete everything logged on " + formatDate(date) + "?",
    );
    if (!sure) {
      return;
    }
    try {
      await deleteEntry(date);
      setDays(days.filter((day) => day.date !== date));
    } catch {
      setErrorMessage("Could not delete. Please try again.");
    }
  }

  // Oldest first, so the charts go from left to right
  const weekDays = days.filter((day) => day.date >= weekStart).reverse();
  const weekWater = average(weekDays.map((day) => day.water));
  const weekSleep = average(weekDays.map((day) => day.sleepHours));

  const shownDays = period === "week" ? weekDays.slice().reverse() : days;

  // Only shown under "All time"
  const allWater = average(days.map((day) => day.water));
  const allSleep = average(days.map((day) => day.sleepHours));

  return (
    <div className="history-page">
      <h1 className="history-title">Everything you have logged</h1>

      {loading && <p className="history-message">Loading…</p>}
      {errorMessage && (
        <p className="history-message" role="alert">
          {errorMessage}
        </p>
      )}

      {!loading && !errorMessage && (
        <>
          <section className="history-section">
            <h2 className="history-heading">This week</h2>

            <div className="history-row">
              <div className="history-card">
                <p className="history-label">Water</p>
                <p className="history-big">
                  {weekWater === 0 ? "–" : weekWater}{" "}
                  <span className="history-unit">glasses / day</span>
                </p>
              </div>

              <div className="history-card">
                <p className="history-label">Sleep</p>
                <p className="history-big">
                  {weekSleep === 0 ? "–" : weekSleep}{" "}
                  <span className="history-unit">hours / night</span>
                </p>
              </div>
            </div>

            {weekDays.length > 0 && (
              <div className="history-row">
                <BarChart
                  title="Water per day"
                  bars={weekDays.map((day) => ({
                    label: formatDate(day.date).slice(0, 3),
                    value: day.water,
                  }))}
                  max={waterGoal}
                  unit="glasses"
                />
                <BarChart
                  title="Sleep per night"
                  bars={weekDays.map((day) => ({
                    label: formatDate(day.date).slice(0, 3),
                    value: day.sleepHours,
                  }))}
                  max={10}
                  unit="h"
                />
              </div>
            )}
          </section>

          <section className="history-section">
            <div className="history-list-top">
              <h2 className="history-heading">Your days</h2>

              <div className="history-tabs">
                <button
                  className={
                    period === "week" ? "history-tab selected" : "history-tab"
                  }
                  onClick={() => setPeriod("week")}
                >
                  Last 7 days
                </button>
                <button
                  className={
                    period === "all" ? "history-tab selected" : "history-tab"
                  }
                  onClick={() => setPeriod("all")}
                >
                  All time
                </button>
              </div>
            </div>

            {period === "all" && days.length > 0 && (
              <p className="history-all-average">
                All time average: {allWater} glasses of water and {allSleep}{" "}
                hours of sleep
              </p>
            )}

            {shownDays.length === 0 ? (
              <div className="history-card history-empty">
                <p>Nothing logged yet.</p>
                <Link to="/water" className="history-link">
                  Log your first glass
                </Link>
              </div>
            ) : (
              <ul className="history-list">
                {shownDays.map((day) => (
                  <li className="history-card history-day" key={day.date}>
                    <p className="history-day-date">{formatDate(day.date)}</p>

                    <p className="history-day-value">
                      <span className="history-label">Water</span>
                      {day.water} / {waterGoal}
                    </p>

                    <p className="history-day-value">
                      <span className="history-label">Sleep</span>
                      {day.sleepHours === 0 ? "–" : day.sleepHours + " h"}
                    </p>

                    <p className="history-day-value">
                      <span className="history-label">Mood</span>
                      {day.mood === 0 ? "–" : moods[day.mood - 1]}
                    </p>

                    {day.note === "" ? (
                      <span className="history-no-note">No note</span>
                    ) : (
                      <button
                        type="button"
                        className="history-note-button"
                        onClick={() => toggleNote(day.date)}
                        aria-expanded={openDate === day.date}
                      >
                        {openDate === day.date ? "Hide note ▴" : "Note ▾"}
                      </button>
                    )}

                    <button
                      className="history-delete"
                      onClick={() => handleDelete(day.date)}
                      aria-label={"Delete " + formatDate(day.date)}
                    >
                      Delete
                    </button>

                    {openDate === day.date && (
                      <p className="history-note">{day.note}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </div>
  );
}

export default HistoryPage;
