import { type Preset, rated } from "./build_preset";

/** Time spent with other people, in person or remote. */
export const SOCIAL: Preset[] = [
  rated("Socializing", 2.5, 3.5, 2, 1.1),
  rated("Family time", 2.5, 4, 2, 1),
  rated("Date or dinner out", 2.5, 4.5, 1.5, 1.1),
  rated("Hosting guests", 3.5, 4, 1.5, 1.2),
  rated("Phone call with a friend", 2, 3, 3, 1),
  rated("Video call with family", 2, 4, 3.5, 1),
  rated("Texting and messaging", 2.5, 2.5, 4, 1),
  rated("Board games", 4, 2.5, 2, 1.1),
  rated("Party or community event", 3, 4, 2.5, 1.2),
  rated("Bar or club", 2.5, 4, 3, 1.2),
  rated("Religious service", 2, 3.5, 1.5, 1),
  rated("Volunteering", 3.5, 3.5, 1.5, 1.1),
  rated("Club or group hobby", 3.5, 3.5, 2, 1.1),
  rated("Meeting new people", 3, 4.5, 2, 1.4),
  rated("Conflict or argument", 3, 4, 2, 2.5),
];
