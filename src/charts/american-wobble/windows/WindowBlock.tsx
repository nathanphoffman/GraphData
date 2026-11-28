import { VARIANCE_LABELS } from "../model/tags";
import type { YearWindow } from "../model/types";
import MatchGrid from "./MatchGrid";
import WindowHeader from "./WindowHeader";

/** Good-feelings and peak windows get a tint so the best years stand out. */
function blockClass(yearWindow: YearWindow): string {
  return yearWindow.highlight ? `wb-window wb-window-${yearWindow.highlight}` : "wb-window";
}

/** One three-year window: what the matching years had in common, and the years themselves. */
export default function WindowBlock({ window: yearWindow }: { window: YearWindow }) {
  const { variance, varianceReason } = yearWindow;

  return (
    <article className={blockClass(yearWindow)}>
      <WindowHeader window={yearWindow} />
      <p className="wb-summary">{yearWindow.summary}</p>
      {variance && varianceReason && (
        <p className="wb-reason">
          <strong>{VARIANCE_LABELS[variance]}:</strong> {varianceReason}
        </p>
      )}
      {yearWindow.matches.length > 0 && <MatchGrid matches={yearWindow.matches} />}
    </article>
  );
}
