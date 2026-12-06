import type { Owner, Segment } from "../types";

/** Text with some parts coloured by who owns the idea. */
export function Inline({ parts }: { parts: Segment[] }) {
  return (
    <>
      {/* Plain text stays as is; parts with an owner get a coloured label. */}
      {parts.map((part) => {
        if (part.owner) {
          return (
            <span key={part.text} className={`auth-tag auth-owner-${part.owner}`}>
              {part.text}
            </span>
          );
        }

        return part.strong ? <strong key={part.text}>{part.text}</strong> : <span key={part.text}>{part.text}</span>;
      })}
    </>
  );
}

/** Coloured label for an owner. */
export function Pill({ owner, children }: { owner: Owner; children: string }) {
  return <span className={`auth-pill auth-owner-${owner}`}>{children}</span>;
}
