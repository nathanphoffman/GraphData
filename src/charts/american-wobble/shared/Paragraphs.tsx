import type { Segment } from "../model/types";
import RichText from "./RichText";

interface ParagraphsProps {
  paragraphs: Segment[][];
  className: string;
}

/** Several paragraphs of rich text; the first words of each are unique, so they serve as the key. */
export default function Paragraphs({ paragraphs, className }: ParagraphsProps) {
  return (
    <div className={className}>
      {paragraphs.map((parts) => (
        <p key={parts[0].text}>
          <RichText parts={parts} />
        </p>
      ))}
    </div>
  );
}
