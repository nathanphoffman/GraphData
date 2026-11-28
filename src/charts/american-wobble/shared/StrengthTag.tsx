import { strengthOf } from "../model/tags";
import type { MilestoneKind } from "../model/types";

/** Four-step label; peaks are coloured green and lows red. */
export default function StrengthTag({ kind, tag }: { kind: MilestoneKind; tag: string }) {
  return <span className={`wb-strength wb-${kind}-${strengthOf(tag)}`}>{tag}</span>;
}
