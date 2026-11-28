import InnovationTag from "../shared/InnovationTag";
import type { Cycle } from "../model/types";
import YearCell from "./YearCell";

/** One full turn of the wobble: its innovation level, good feelings, peak and low. */
export default function CycleRow({ cycle }: { cycle: Cycle }) {
  return (
    <tr className={`wb-row-${cycle.kind}`}>
      <td className="wb-number">{cycle.number}</td>
      <td className="wb-innovation-cell">
        <InnovationTag level={cycle.innovation.level} />
        <span className="wb-detail">{cycle.innovation.note}</span>
      </td>
      <YearCell kind="good" milestone={cycle.goodFeelings} />
      <YearCell kind="peak" milestone={cycle.peak} />
      <YearCell kind="low" milestone={cycle.low} />
    </tr>
  );
}
