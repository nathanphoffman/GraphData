import StrengthTag from "../shared/StrengthTag";
import type { ScenarioHeading, Scenarios } from "../model/types";
import ScenarioRow from "./ScenarioRow";

const YEAR_HEADINGS = ["Low", "Good feelings", "Peak"];

function GroupHeading({ heading }: { heading: ScenarioHeading }) {
  return (
    <th colSpan={YEAR_HEADINGS.length} className="wb-group">
      {heading.label} <StrengthTag kind="peak" tag={heading.strength} />
    </th>
  );
}

/** The next cycle under each innovation level; the darker the row, the less likely it is. */
export default function ScenarioTable({ scenarios }: { scenarios: Scenarios }) {
  return (
    <table className="wb-table wb-scenarios">
      <thead>
        <tr>
          <th rowSpan={2}>Innovation scenario</th>
          <GroupHeading heading={scenarios.nextHeading} />
          <GroupHeading heading={scenarios.afterHeading} />
        </tr>
        <tr>
          {[...YEAR_HEADINGS, ...YEAR_HEADINGS].map((heading, index) => (
            <th key={`${heading}-${index < YEAR_HEADINGS.length}`}>{heading}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {scenarios.rows.map((scenario, rank) => (
          <ScenarioRow key={scenario.level} scenario={scenario} rank={rank} />
        ))}
      </tbody>
    </table>
  );
}
