// MoodTile: one 3D tile with a face and a word. The chosen one turns gold.
import "./MoodTile.css";

interface MoodTileProps {
  emoji: string; // the face, for example "🙂"
  word: string; // the word under the face, for example "Good"
  selected: boolean; // true = this is the chosen mood
  onPick: () => void; // what happens when you tap the tile
}

function MoodTile({ emoji, word, selected, onPick }: MoodTileProps) {
  let className = "mood-tile";
  if (selected) {
    className = className + " mood-tile-selected";
  }

  return (
    <button
      type="button"
      className={className}
      onClick={onPick}
      aria-pressed={selected}
    >
      <span className="mood-tile-emoji" aria-hidden="true">
        {emoji}
      </span>
      <span>{word}</span>
    </button>
  );
}

export default MoodTile;
