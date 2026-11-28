import type { Segment } from "../model/types";

/** Joins the style names a piece of text asks for, e.g. "wb-strong wb-good". */
function pieceClass(part: Segment): string {
  return [part.strong && "wb-strong", part.italic && "wb-italic", part.good && "wb-good"].filter(Boolean).join(" ");
}

/** Text made of plain, bold, italic and green pieces. */
export default function RichText({ parts }: { parts: Segment[] }) {
  return (
    <>
      {parts.map((part) => (
        <span key={part.text} className={pieceClass(part)}>
          {part.text}
        </span>
      ))}
    </>
  );
}
