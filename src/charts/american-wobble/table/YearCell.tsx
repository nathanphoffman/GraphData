import StrengthTag from "../shared/StrengthTag";
import type { Milestone, MilestoneKind } from "../model/types";

interface YearCellProps {
  kind: MilestoneKind;
  milestone: Milestone;
}

/** A year with its strength tag and a short note about what happened. */
export default function YearCell({ kind, milestone }: YearCellProps) {
  return (
    <td className={`wb-year wb-year-${kind}`}>
      {milestone.year}
      {milestone.badge && <span className="wb-badge">{milestone.badge}</span>}
      {milestone.strength && (
        <div>
          <StrengthTag kind={kind} tag={milestone.strength} />
        </div>
      )}
      {milestone.note && <span className="wb-detail">{milestone.note}</span>}
    </td>
  );
}
