import { type KeyboardEvent, useRef, useState } from "react";
import { callApi } from "../../api";
import Modal from "../../components/Modal";
import type { Item } from "./score/ranking_types";

/** The key that adds the next feature row. */
const ENTER_KEY = "Enter";

/** One editable row; the id keeps React's list stable when rows are removed. */
type FeatureRow = { id: number; text: string };

/** A pop-up listing an item's planned features as editable rows; Save replaces the saved list, and rows left empty are dropped. */
export function FeaturesModal({
  rankingId,
  item,
  onClose,
  onSaved,
}: {
  rankingId: string;
  item: Item;
  onClose: () => void;
  onSaved: () => Promise<void>;
}) {
  const nextId = useRef(0);
  const makeRow = (text: string): FeatureRow => ({ id: nextId.current++, text });
  const [rows, setRows] = useState<FeatureRow[]>(() => (item.features?.length ? item.features : [""]).map(makeRow));
  const [message, setMessage] = useState("");
  const focusLast = useRef(false);

  const change = (index: number, text: string) =>
    setRows(rows.map((row, rowIndex) => (rowIndex === index ? { ...row, text } : row)));

  const addRow = () => {
    focusLast.current = true;
    setRows([...rows, makeRow("")]);
  };

  const keys = (event: KeyboardEvent, index: number) => {
    if (event.key !== ENTER_KEY) return;
    event.preventDefault();

    if (index === rows.length - 1) addRow();
  };

  const save = async () => {
    const features = rows.map((row) => row.text.trim()).filter((row) => row !== "");

    try {
      await callApi(`/api/rankings/${rankingId}/items/${encodeURIComponent(item.name)}/features`, "PUT", { features });
      await onSaved();
      onClose();
    } catch (problem) {
      setMessage((problem as Error).message);
    }
  };

  return (
    <Modal className="rankings-modal" onClose={onClose}>
      <h3>{item.name} · planned features</h3>
      <ul>
        {rows.map((row, index) => (
          <li key={row.id}>
            <input
              value={row.text}
              placeholder="Feature…"
              aria-label={`Feature ${index + 1}`}
              onChange={(changeEvent) => change(index, changeEvent.target.value)}
              onKeyDown={(keyEvent) => keys(keyEvent, index)}
              ref={(input) => {
                if (input && focusLast.current && index === rows.length - 1) {
                  focusLast.current = false;
                  input.focus();
                }
              }}

            />
            <button
              type="button"
              aria-label={`Remove feature ${index + 1}`}
              onClick={() => setRows(rows.filter((_row, rowIndex) => rowIndex !== index))}
            >
              ✕
            </button>
          </li>
        ))}

      </ul>
      <button type="button" onClick={addRow}>
        + Add feature
      </button>
      <div className="rankings-modal-actions">
        <button type="button" onClick={() => void save()}>
          Save
        </button>
        <button type="button" onClick={onClose}>
          Cancel
        </button>
        {message && <span role="alert">{message}</span>}
      </div>
    </Modal>
  );
}
