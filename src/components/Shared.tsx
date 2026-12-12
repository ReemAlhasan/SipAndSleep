// Small components that are used on several pages.
import type { ReactNode } from "react";
import { Link } from "react-router";
import type { AccentColor } from "../types";
import "./Shared.css";

// The coloured label and the big question at the top of a page
interface PageHeaderProps {
  label: string;
  question: string;
  color: AccentColor;
}

export function PageHeader({ label, question, color }: PageHeaderProps) {
  return (
    <header className={"page-header page-header-" + color}>
      <p className="page-header-label">{label}</p>
      <h1 className="page-header-question">{question}</h1>
    </header>
  );
}

// A 3D button. "outline" is the dark version, "pulse" makes it glow.
interface GlowButtonProps {
  color: AccentColor;
  variant?: "main" | "outline";
  onClick: () => void;
  disabled?: boolean;
  pulse?: boolean;
  children: ReactNode;
}

export function GlowButton({
  color,
  variant = "main",
  onClick,
  disabled = false,
  pulse = false,
  children,
}: GlowButtonProps) {
  let className =
    "glow-button glow-button-" + variant + " glow-button-" + color;
  if (pulse) {
    className += " glow-button-pulse";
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

// Shown after saving. role="status" lets screen readers announce it.
export function SavedMessage({ color }: { color: AccentColor }) {
  return (
    <p className={"saved-message saved-message-" + color} role="status">
      ✓ Saved
    </p>
  );
}

// Link back to the home page, shown in the top left corner
export function BackHome({ color }: { color: AccentColor }) {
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
