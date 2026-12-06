import { useEffect, useRef, useState } from "react";
import { PRESET_ACTIVITIES } from "../model/presets";

/** Where the list sits on screen: below the box, or above it when there is no room below. */
interface ListPosition {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
}

/** Height the list may grow to; the same number is used in the CSS. */
const LIST_MAX_HEIGHT = 280;

interface Props {
  value: string;
  onChange: (name: string) => void;
}

/** Place the list by screen position (not inside the table), because the table's scroll box would clip it. */
function positionList(input: HTMLInputElement): ListPosition {
  const box = input.getBoundingClientRect();
  const fitsBelow = box.bottom + LIST_MAX_HEIGHT <= window.innerHeight;

  return fitsBelow
    ? { top: box.bottom, left: box.left, width: box.width }
    : { bottom: window.innerHeight - box.top, left: box.left, width: box.width };
}

/** A text box that drops a list of presets open as soon as you focus it; typing narrows the list or makes your own name. */
export default function ActivityNameInput({ value, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState<ListPosition | null>(null);
  const [filterText, setFilterText] = useState("");
  const matches = PRESET_ACTIVITIES.filter((preset) => preset.name.toLowerCase().includes(filterText.toLowerCase()));
  const isOpen = position !== null;

  // The list is fixed to the screen, so close it rather than let it drift away from its box when the page moves.
  // Scrolling the list itself must not count, or the mouse wheel would close it.
  useEffect(() => {
    if (!isOpen) return;

    const close = () => setPosition(null);
    const closeUnlessListScrolled = (scrollEvent: Event) => {
      if (!listRef.current?.contains(scrollEvent.target as Node)) close();
    };

    window.addEventListener("scroll", closeUnlessListScrolled, true);
    window.addEventListener("resize", close);

    return () => {
      window.removeEventListener("scroll", closeUnlessListScrolled, true);
      window.removeEventListener("resize", close);
    };
  }, [isOpen]);

  const open = () => {
    if (!inputRef.current) return;

    // Show every preset on focus, even when the box already has text, so the list never seems missing.
    setFilterText("");
    setPosition(positionList(inputRef.current));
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
        <ul ref={listRef} className="activity-name-list" style={position}>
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
