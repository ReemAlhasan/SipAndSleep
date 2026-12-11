// NoteBox: a journal-style text box with a pen icon and a "0 / 300" counter.
import "./NoteBox.css";

interface NoteBoxProps {
  value: string; // the text right now
  maxLength: number; // the most letters you can write
  onChange: (value: string) => void; // what happens when you type
}

function NoteBox({ value, maxLength, onChange }: NoteBoxProps) {
  return (
    <div className="note-box">
      {/* htmlFor + id connect the label to the text box (screen readers) */}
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

      {/* How many letters you have used */}
      <p className="note-box-count">
        {value.length} / {maxLength}
      </p>
    </div>
  );
}

export default NoteBox;
