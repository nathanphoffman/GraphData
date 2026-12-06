import { useEffect, useRef, useState } from "react";
import { PRESET_ACTIVITIES } from "../model/presets";

interface ListPosition {
  top: number;
  left: number;
  width: number;
}

interface Props {
  value: string;
  onChange: (name: string) => void;
}

/** Keep the list's position out of the table's scroll box, which would otherwise clip it. */
function positionBelow(input: HTMLInputElement): ListPosition {
  const box = input.getBoundingClientRect();

  return { top: box.bottom, left: box.left, width: box.width };
}

/** A text box that drops a list of presets open as soon as you focus it; typing narrows the list or makes your own name. */
export default function ActivityNameInput({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [position, setPosition] = useState<ListPosition | null>(null);
  const [filterText, setFilterText] = useState("");
  const matches = PRESET_ACTIVITIES.filter((preset) => preset.name.toLowerCase().includes(filterText.toLowerCase()));
  const isOpen = position !== null;

  // The list is fixed to the screen, so close it rather than let it drift away from its box when the page moves.
  useEffect(() => {
    if (!isOpen) return;

    const close = () => setPosition(null);

    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);

    return () => {
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [isOpen]);

  const open = () => {
    if (!inputRef.current) return;

    // Show every preset on focus, even when the box already has text, so the list never seems missing.
    setFilterText("");
    setPosition(positionBelow(inputRef.current));
  };

  return (
    <>
      <input
        ref={inputRef}
        aria-label="Activity name"
        placeholder="Pick or type an activity"
        value={value}
        onFocus={open}
        onClick={open}
        onBlur={() => setPosition(null)}
        onKeyDown={(keyEvent) => keyEvent.key === "Escape" && setPosition(null)}
        onChange={(changeEvent) => {
          setFilterText(changeEvent.target.value);
          onChange(changeEvent.target.value);
        }}
      />
      {position && matches.length > 0 && (
        <ul className="activity-name-list" style={position}>
          {matches.map((preset) => (
            <li key={preset.name}>
              {/* mouse down, not click: a click would only come after the blur has already closed the list */}
              <button
                type="button"
                onMouseDown={(mouseEvent) => {
                  mouseEvent.preventDefault();
                  onChange(preset.name);
                  setPosition(null);
                }}
              >
                {preset.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
