import { useState } from "react";
import { parseActivities } from "../model/storage";
import type { Activity } from "../model/types";

/** Turn pasted text into activities, or explain what is wrong with it. */
function readPastedActivities(text: string): { activities: Activity[] } | { error: string } {
  try {
    const activities = parseActivities(JSON.parse(text));

    return activities
      ? { activities }
      : {
          error:
            "That JSON is not a list of activities with name, hours, effort, socialness, disconnection, stress and fixedScore.",
        };
  } catch {
    return { error: "That is not valid JSON." };
  }
}

/** A collapsed box for pasting saved JSON to replace the whole activity list. */
export default function ImportPanel({ onImport }: { onImport: (activities: Activity[]) => void }) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    const result = readPastedActivities(text);

    if ("error" in result) {
      setError(result.error);

      return;
    }

    onImport(result.activities);
    setText("");
    setError(null);
  };

  return (
    <details className="activity-import">
      <summary>Restore from JSON</summary>
      <textarea
        aria-label="Activities JSON"
        rows={6}
        value={text}
        placeholder="Paste your activities JSON here"
        onChange={(changeEvent) => setText(changeEvent.target.value)}
      />
      <button type="button" onClick={load}>
        Replace my activities
      </button>
      {error && <p className="activity-warning">{error}</p>}
    </details>
  );
}
