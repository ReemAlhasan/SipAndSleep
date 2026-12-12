// One mood to choose: a face and a word. The chosen tile turns gold.
import "./MoodTile.css";

interface MoodTileProps {
  emoji: string;
  word: string;
  selected: boolean;
  onPick: () => void;
}

function MoodTile({ emoji, word, selected, onPick }: MoodTileProps) {
  let className = "mood-tile";
  if (selected) {
    className += " mood-tile-selected";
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
