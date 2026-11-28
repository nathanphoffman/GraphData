import type { PastMatch } from "../model/types";

/** What happened in the same stretch of each past cycle. */
export default function MatchGrid({ matches }: { matches: PastMatch[] }) {
  return (
    <div className="wb-grid">
      {matches.map((match) => (
        <div key={match.years} className="wb-past-match">
          <span className="wb-past-years">{match.years}</span>
          {match.what}
        </div>
      ))}
    </div>
  );
}
