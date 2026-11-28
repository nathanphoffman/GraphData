import { MATCH_LABELS, VARIANCE_LABELS } from "../model/tags";
import type { YearWindow } from "../model/types";

/** Years, name and quality badges of one three-year window. */
export default function WindowHeader({ window: yearWindow }: { window: YearWindow }) {
  const { variance, match } = yearWindow;

  return (
    <div className="wb-window-head">
      <span className="wb-window-years">
        {yearWindow.years} <small>±2</small>
      </span>
      <span className="wb-window-name">{yearWindow.name}</span>
      {variance && <span className={`wb-variance wb-variance-${variance}`}>({VARIANCE_LABELS[variance]})</span>}
      {yearWindow.phase && <span className="wb-phase">{yearWindow.phase}</span>}
      {match && <span className={`wb-match wb-match-${match}`}>{MATCH_LABELS[match]}</span>}
    </div>
  );
}
