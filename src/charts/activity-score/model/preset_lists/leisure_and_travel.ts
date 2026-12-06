import { type Preset, rated } from "./build_preset";

/** Screens, hobbies, reading, errands and getting around. */
export const LEISURE_AND_TRAVEL: Preset[] = [
  rated("Video games", 1, 1, 2, 1),
  rated("Watching TV or video", 2, 1, 5, 1),
  rated("Scrolling social media", 3, 1.5, 5, 1),
  rated("Browsing the web", 2.5, 1, 3.5, 1),
  rated("Chatting with an AI", 4.5, 1, 2.5, 1.1),
  rated("Reading a book", 3, 1, 2, 1.1),
  rated("Listening to music or podcasts", 1.5, 1, 2, 1),
  rated("Hobbies and crafts", 3.5, 1, 2, 1.1),
  rated("Playing an instrument", 4, 1, 1.5, 1.1),
  rated("Relaxing outdoors", 2, 1, 1, 1),
  rated("Movie, theater or concert", 2, 2.5, 3, 1),
  rated("Shopping and errands", 4.5, 1, 2, 1),
  rated("Driving or commuting", 4.5, 1, 2, 1),
  rated("Public transit", 2.5, 1.5, 3, 1),
  rated("Travel and sightseeing", 3.5, 2.5, 1, 1),
];
