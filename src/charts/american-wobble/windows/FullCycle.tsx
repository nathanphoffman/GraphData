import Notice from "../shared/Notice";
import type { FullCycleData } from "../model/types";
import PhaseSection from "./PhaseSection";

/** The second half of the page: one full turn of the wobble in three-year windows. */
export default function FullCycle({ cycle }: { cycle: FullCycleData }) {
  return (
    <section className="wb-full-cycle">
      <h2>{cycle.title}</h2>
      <p className="wb-intro">{cycle.intro}</p>
      <p className="wb-key">{cycle.matchKey}</p>
      <Notice parts={cycle.shockNote} />
      {cycle.phases.map((phase) => (
        <PhaseSection key={phase.title} phase={phase} />
      ))}
      <p className="wb-foot">{cycle.footer}</p>
    </section>
  );
}
