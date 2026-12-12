// Text box for a short note about the day, with a character counter
import "./NoteBox.css";

interface NoteBoxProps {
  value: string;
  maxLength: number;
  onChange: (value: string) => void;
}

function NoteBox({ value, maxLength, onChange }: NoteBoxProps) {
  return (
    <div className="note-box">
      <label className="note-box-label" htmlFor="day-note">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
        </svg>
        NOTE ABOUT YOUR DAY
      </label>

      <textarea
        className="note-box-text"
        id="day-note"
        rows={3}
        maxLength={maxLength}
        placeholder="How was your day? Write a few words…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      <p className="note-box-count">
        {value.length} / {maxLength}
      </p>
    </div>
  );
}

export default NoteBox;
