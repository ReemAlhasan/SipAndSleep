// src/services/entries.ts
// Simple functions the pages use to save and load days.
// The pages never talk to Firebase directly, only through these functions.

import { collection, doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import type { DayEntry } from "../types";

// The values a page can save. "?" means optional: you may leave it out.
export type DayChanges = {
  water?: number;
  sleepHours?: number;
  sleepQuality?: number;
  mood?: number;
  note?: string;
};

// Turn a Date into text like "2026-11-30" (in the user's own time zone)
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Today's date as text, e.g. "2026-11-30"
export function getTodayDate(): string {
  return formatDate(new Date());
}

// Find the logged-in user's drawer: users/{uid}/days
function getDaysCollection() {
  const user = auth.currentUser;
  if (user === null) {
    throw new Error("Nobody is logged in.");
  }
  return collection(db, "users", user.uid, "days");
}

// Save some values for a day (today if no date is given).
// Only the values you send are changed; the rest of the day stays.
export async function saveEntry(
  changes: DayChanges,
  date = getTodayDate(),
): Promise<void> {
  const dayRef = doc(getDaysCollection(), date);
  await setDoc(dayRef, { ...changes, date }, { merge: true });
}

// An empty day: 0 and "" mean "not filled in yet"
function emptyDay(date: string): DayEntry {
  return { date, water: 0, sleepHours: 0, sleepQuality: 0, mood: 0, note: "" };
}

// Get one day. If nothing is saved yet, you get an empty day.
export async function getEntry(date: string): Promise<DayEntry> {
  const snapshot = await getDoc(doc(getDaysCollection(), date));
  if (!snapshot.exists()) {
    return emptyDay(date);
  }
  const saved = snapshot.data() as DayChanges;
  return { ...emptyDay(date), ...saved };
}

// Get today's values
export function getToday(): Promise<DayEntry> {
  return getEntry(getTodayDate());
}
