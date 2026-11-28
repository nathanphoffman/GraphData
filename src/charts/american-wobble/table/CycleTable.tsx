import type { Cycle } from "../model/types";
import CycleRow from "./CycleRow";

const COLUMN_HEADINGS = ["#", "Innovation", "Good feelings", "Peak", "Low"];

/** Every cycle since 1752, with the forecast ones shaded. */
export default function CycleTable({ cycles }: { cycles: Cycle[] }) {
  return (
    <table className="wb-table">
      <thead>
        <tr>
          {COLUMN_HEADINGS.map((heading) => (
            <th key={heading}>{heading}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {cycles.map((cycle) => (
          <CycleRow key={cycle.number} cycle={cycle} />
        ))}
      </tbody>
    </table>
  );
}
