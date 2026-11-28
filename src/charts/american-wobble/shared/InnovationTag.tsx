import { innovationOf } from "../model/tags";

/** Blue label for how fast technology was changing. */
export default function InnovationTag({ level }: { level: string }) {
  return <span className={`wb-innovation wb-innovation-${innovationOf(level)}`}>{level}</span>;
}
