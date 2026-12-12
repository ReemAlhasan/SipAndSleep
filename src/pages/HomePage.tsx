import { useEffect, useState } from "react";
import LogCard from "../components/LogCard";
import { getToday } from "../services/entries";
import type { DayEntry } from "../types";
import waterIcon from "../assets/water.svg";
import moonIcon from "../assets/moon.svg";
import smileIcon from "../assets/smile.svg";
import "./HomePage.css";

const moodWords = ["Terrible", "Bad", "Okay", "Good", "Great"];

// Turn today's values into the text shown on the cards
function waterText(glasses: number): string {
  if (glasses === 0) {
    return "Not logged yet";
  }
  const liters = glasses * 0.25; // 1 glass = 250 ml
  return glasses + " glasses · " + liters + " L";
}

function sleepText(hours: number): string {
  if (hours === 0) {
    return "Not logged yet";
  }
  return hours + " hours";
}

function moodText(mood: number): string {
  if (mood === 0) {
    return "Not logged yet";
  }
  return moodWords[mood - 1];
}

function HomePage() {
  const [today, setToday] = useState<DayEntry | null>(null); // null while loading

  useEffect(() => {
    async function loadToday() {
      const savedDay = await getToday();
      setToday(savedDay);
    }
    loadToday();
  }, []);

  return (
    <main className="home">
      <h1 className="title">How’s Your Day Going?</h1>
      <div className="subtitle-row">
        <span className="subtitle-line subtitle-line-left"></span>
        <p className="subtitle">Drink well · Sleep well · Feel well</p>
        <span className="subtitle-line subtitle-line-right"></span>
      </div>

      <div className="card-list">
        <LogCard
          label="Water"
          status={today === null ? "Loading…" : waterText(today.water)}
          path="/water"
          icon={waterIcon}
          color="water"
        />
        <LogCard
          label="Sleep"
          status={today === null ? "Loading…" : sleepText(today.sleepHours)}
          path="/sleep"
          icon={moonIcon}
          color="sleep"
        />
        <LogCard
          label="Mood"
          status={today === null ? "Loading…" : moodText(today.mood)}
          path="/mood"
          icon={smileIcon}
          color="mood"
        />
      </div>
    </main>
  );
}

export default HomePage;
