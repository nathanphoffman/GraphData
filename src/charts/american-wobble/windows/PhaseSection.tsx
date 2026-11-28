import type { Phase } from "../model/types";
import WindowBlock from "./WindowBlock";

/** A named stretch of the cycle, such as the climb or the descent. */
export default function PhaseSection({ phase }: { phase: Phase }) {
  return (
    <section>
      <h3 className="wb-phase-title">{phase.title}</h3>
      {phase.windows.map((yearWindow) => (
        <WindowBlock key={yearWindow.years} window={yearWindow} />
      ))}
    </section>
  );
}
