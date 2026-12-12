// What is saved for one day
export type DayEntry = {
  date: string; // e.g. "2026-11-12"
  water: number; // glasses of water
  sleepHours: number; // hours of sleep, e.g. 7.5
  sleepQuality: number; // 1 to 5, 0 = not filled in
  mood: number; // 1 to 5, 0 = not filled in
  note: string;
};

// The colour of each page: blue, purple and gold
export type AccentColor = "water" | "sleep" | "mood";
