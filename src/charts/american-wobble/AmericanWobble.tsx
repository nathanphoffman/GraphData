import data from "../../../data/american-wobble/american-wobble.json";
import "./styles.css";
import type { WobbleData } from "./model/types";
import Notice from "./shared/Notice";
import Paragraphs from "./shared/Paragraphs";
import CycleTable from "./table/CycleTable";
import Equation from "./table/Equation";
import ScenarioTable from "./table/ScenarioTable";
import FullCycle from "./windows/FullCycle";

const model = data as WobbleData;

/** The American Wobble: the cycle table, the alternative futures and the window-by-window forecast. */
export default function AmericanWobble() {
  return (
    <div className="wobble">
      <Paragraphs paragraphs={model.points} className="wb-points" />
      <Equation equation={model.equation} />
      <CycleTable cycles={model.cycles} />
      <h2>Alternative futures</h2>
      <p className="wb-intro">{model.scenarios.intro}</p>
      <ScenarioTable scenarios={model.scenarios} />
      <Notice parts={model.scenarios.note} />
      <Paragraphs paragraphs={model.footnotes} className="wb-foot" />
      <FullCycle cycle={model.fullCycle} />
    </div>
  );
}
