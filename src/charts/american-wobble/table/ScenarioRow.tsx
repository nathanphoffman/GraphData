import InnovationTag from "../shared/InnovationTag";
import type { Scenario, ScenarioYears } from "../model/types";

/** The order the years appear in under each group heading. */
const YEAR_ORDER: (keyof ScenarioYears)[] = ["low", "goodFeelings", "peak"];
const YEAR_CLASSES = { low: "wb-low-year", goodFeelings: "wb-good-year", peak: "wb-peak-year" };

function YearCells({ years, group }: { years: ScenarioYears; group: string }) {
  return (
    <>
      {YEAR_ORDER.map((name) => (
        <td key={`${group}-${name}`} className={YEAR_CLASSES[name]}>
          {years[name]}
        </td>
      ))}
    </>
  );
}

/** One innovation scenario: what it means, then the years for the next cycle and the one after. */
export default function ScenarioRow({ scenario, rank }: { scenario: Scenario; rank: number }) {
  return (
    <tr className={`wb-scenario-${rank}`}>
      <td className="wb-scenario-name">
        <InnovationTag level={scenario.level} />
        <span className="wb-detail">{scenario.note}</span>
      </td>
      <YearCells years={scenario.next} group="next" />
      <YearCells years={scenario.after} group="after" />
    </tr>
  );
}
