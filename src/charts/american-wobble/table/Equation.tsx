import type { Equation as EquationData } from "../model/types";

/** The formula for the gap between highs, with the innovation factors below it. */
export default function Equation({ equation }: { equation: EquationData }) {
  return (
    <div className="wb-equation">
      <strong>{equation.label}</strong> = {equation.formula}
      <div className="wb-factors">
        {equation.factors} <span>({equation.factorNote})</span>
      </div>
    </div>
  );
}
