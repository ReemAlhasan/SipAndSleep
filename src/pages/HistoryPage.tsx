import { useEffect, useState } from "react";
import { Link } from "react-router";
import { deleteEntry, getAllDays, getLastDays } from "../services/entries";
import type { DayEntry } from "../types";
import "./HistoryPage.css";

// Same emojis as on the Mood page, from worst (score 1) to best (score 5)
const moods = ["😞", "😕", "😐", "🙂", "😄"];

// The goal for one day, same as on the Today page
const waterGoal = 8;

// Turn a Date into text like "2026-12-03", the same way the database does
function toDateText(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// The first day of "this week" = 6 days ago. Today + 6 days back = 7 days.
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

// The average of some numbers, with one decimal, e.g. 6.5
// 0 means "not logged", so those days are skipped.
function average(numbers: number[]): number {
  const logged = numbers.filter((number) => number > 0);
  if (logged.length === 0) {
    return 0;
  }
  const total = logged.reduce((sum, number) => sum + number, 0);
  return Math.round((total / logged.length) * 10) / 10;
}

// ---------- A small bar chart, used twice: for water and for sleep ----------

interface Bar {
  label: string; // shown under the bar, e.g. "Thu"
  value: number; // the height, e.g. 6 glasses
}

interface BarChartProps {
  title: string;
  bars: Bar[];
  max: number; // the value that fills the whole height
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

            {/* The bar is as high as the value: max = 100% */}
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

// ---------- The History page ----------

function HistoryPage() {
  // "week" = the last 7 days, "all" = every saved day
  const [period, setPeriod] = useState<"week" | "all">("week");
  // The days from the database, newest first
  const [days, setDays] = useState<DayEntry[]>([]);
  // true while we wait for the database
  const [loading, setLoading] = useState(true);
  // Text shown if something goes wrong
  const [errorMessage, setErrorMessage] = useState("");

  // Get the days from the database when the page opens,
  // and again every time "period" changes
  useEffect(() => {
    async function loadDays() {
      try {
        if (period === "week") {
          setDays(await getLastDays(7));
        } else {
          setDays(await getAllDays());
        }
      } catch {
        setErrorMessage("Could not load your history. Please try again.");
      }
      setLoading(false);
    }
    loadDays();
  }, [period]);

  // When you click "Last 7 days" or "All time"
  function choosePeriod(newPeriod: "week" | "all") {
    if (newPeriod !== period) {
      setLoading(true);
      setErrorMessage("");
      setPeriod(newPeriod);
    }
  }

  // When you click "Delete" on a day
  async function handleDelete(date: string) {
    const sure = window.confirm("Delete everything logged on " + formatDate(date) + "?");
    if (!sure) {
      return;
    }
    try {
      await deleteEntry(date);
      // Remove the day from the list on the screen too
      setDays(days.filter((day) => day.date !== date));
    } catch {
      setErrorMessage("Could not delete. Please try again.");
    }
  }

  // This week = the days from weekStart until today, oldest first for the charts
  const weekDays = days.filter((day) => day.date >= weekStart).reverse();
  const weekWater = average(weekDays.map((day) => day.water));
  const weekSleep = average(weekDays.map((day) => day.sleepHours));

  // The averages for every saved day (only shown under "All time")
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
          {/* ---------- This week: averages and charts ---------- */}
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

          {/* ---------- Your days: one card per day ---------- */}
          <section className="history-section">
            <div className="history-list-top">
              <h2 className="history-heading">Your days</h2>

              <div className="history-tabs">
                <button
                  className={period === "week" ? "history-tab selected" : "history-tab"}
                  onClick={() => choosePeriod("week")}
                >
                  Last 7 days
                </button>
                <button
                  className={period === "all" ? "history-tab selected" : "history-tab"}
                  onClick={() => choosePeriod("all")}
                >
                  All time
                </button>
              </div>
            </div>

            {period === "all" && days.length > 0 && (
              <p className="history-all-average">
                All time average: {allWater} glasses of water and {allSleep} hours of sleep
              </p>
            )}

            {days.length === 0 ? (
              <div className="history-card history-empty">
                <p>Nothing logged yet.</p>
                <Link to="/water" className="history-link">
                  Log your first glass
                </Link>
              </div>
            ) : (
              <ul className="history-list">
                {days.map((day) => (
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

                    <button
                      className="history-delete"
                      onClick={() => handleDelete(day.date)}
                      aria-label={"Delete " + formatDate(day.date)}
                    >
                      Delete
                    </button>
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