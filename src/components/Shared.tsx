// Shared components: small building blocks used on the Water, Sleep and Mood pages.
// Each one is written once here and used on several pages with different props.
import type { ReactNode } from "react";
import { Link } from "react-router";
import type { AccentColor } from "../types";
import "./Shared.css";

// ---------- 1. PageHeader: the small coloured label + the big glowing question ----------

// Props: what each page sends into its header
interface PageHeaderProps {
  label: string; // the small word on top, e.g. "WATER"
  question: string; // the big question, e.g. "How much have you sipped today?"
  color: AccentColor; // which page colour: "water", "sleep" or "mood"
}

export function PageHeader({ label, question, color }: PageHeaderProps) {
  return (
    <header className={"page-header page-header-" + color}>
      <p className="page-header-label">{label}</p>
      <h1 className="page-header-question">{question}</h1>
    </header>
  );
}

// ---------- 2. GlowButton: a 3D button like the cards on Home ----------

// Props: what a page sends into the button
interface GlowButtonProps {
  color: AccentColor; // "water", "sleep" or "mood"
  variant?: "main" | "outline"; // main = filled 3D button, outline = dark with a coloured edge
  onClick: () => void; // what happens on click
  disabled?: boolean; // true = greyed out, can't be clicked
  pulse?: boolean; // true = glows softly, e.g. when there is something to save
  children: ReactNode; // the text inside the button
}

// The ? means the prop can be left out; then the default after = is used.
export function GlowButton({
  color,
  variant = "main",
  onClick,
  disabled = false,
  pulse = false,
  children,
}: GlowButtonProps) {
  // Build the class names from the props,
  // e.g. "glow-button glow-button-main glow-button-water"
  let className =
    "glow-button glow-button-" + variant + " glow-button-" + color;
  if (pulse) {
    className = className + " glow-button-pulse";
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// ---------- 3. SavedMessage: the "✓ Saved" pill ----------

// Props: what a page sends in
interface SavedMessageProps {
  color: AccentColor; // "water", "sleep" or "mood"
}

// role="status" = a screen reader reads it out loud
export function SavedMessage({ color }: SavedMessageProps) {
  return (
    <p className={"saved-message saved-message-" + color} role="status">
      ✓ Saved
    </p>
  );
}

// ---------- 4. BackHome: a small "← Home" pill at the top of a page ----------

interface BackHomeProps {
  color: AccentColor; // "water", "sleep" or "mood": the glow on hover
}

// A Link (not a button), because it takes you to another page
export function BackHome({ color }: BackHomeProps) {
  return (
    <Link to="/" className={"back-home back-home-" + color}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
      Back to Home
    </Link>
  );
}
