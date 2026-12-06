import type { ComponentType } from "react";
import ActivityScore from "./activity-score/ActivityScore";
import AllIntelligence from "./all-intelligence/AllIntelligence";
import AmericanWobble from "./american-wobble/AmericanWobble";
import AstronomyTargets from "./astronomy-targets/AstronomyTargets";
import BoardGames from "./board-games/BoardGames";
import CodeQualityEntropy from "./code-quality-entropy/CodeQualityEntropy";
import DndSales from "./dnd-sales/DndSales";
import EconomicSystemsMap from "./economic-systems-map/EconomicSystemsMap";
import LanguageOutlook from "./language-outlook/LanguageOutlook";
import MaintainabilityCalculator from "./maintainability-calculator/MaintainabilityCalculator";
import MinimalismCalculator from "./minimalism-calculator/MinimalismCalculator";
import NeuronIntelligence from "./neuron-intelligence/NeuronIntelligence";
import ProjectPriority from "./project-priority/ProjectPriority";
import RalphLoops from "./ralph-loops/RalphLoops";
import RuleOfAuthorship from "./rule-of-authorship/RuleOfAuthorship";
import TinyMightyBestiary from "./tiny-mighty-bestiary/TinyMightyBestiary";
import TopRankings from "./top-rankings/TopRankings";
import WeightJourney from "./weight-journey/WeightJourney";

/** Home page sections, in display order. */
const SCIENCE_CATEGORY = "Science";
const CALCULATORS_CATEGORY = "Calculators";
const TABLETOP_CATEGORY = "Tabletop RPGs";
const TECH_CATEGORY = "Tech & economics";
export const categories = [CALCULATORS_CATEGORY, TABLETOP_CATEGORY, TECH_CATEGORY, SCIENCE_CATEGORY] as const;
export type Category = (typeof categories)[number];

export interface ChartEntry {
  /** URL slug, e.g. /language-outlook */
  id: string;
  title: string;
  category: Category;
  description: string;
  component: ComponentType;

  /** Leave the description off the chart's own page (the home page still shows it). */
  hidePageDescription?: boolean;

  /** Not listed on the home page; only reachable by typing the URL. */
  unlisted?: boolean;
}

/**
 * Every chart in the project is listed here.
 * To add a chart: create a component under src/charts/<name>/, import it, and add one entry below.
 */
export const charts: ChartEntry[] = [
  {
    id: "activity-score",
    title: "Activity Score",
    category: CALCULATORS_CATEGORY,
    description:
      "Score a waking day: rate each activity on effort, socialness, disconnection and stress, then see the day's geometric score, flux and overall health score with live charts and example days.",
    component: ActivityScore,
  },
  {
    id: "language-outlook",
    title: "Programming Language Outlook",
    category: TECH_CATEGORY,
    description:
      "Programming language popularity weighted by developer opinion, 2019-2026, with 4-year trend lines and a 10-year projection.",
    component: LanguageOutlook,
    hidePageDescription: true,
  },
  {
    id: "maintainability-calculator",
    title: "Maintainability Calculator",
    category: CALCULATORS_CATEGORY,
    description:
      "How hard a codebase is to maintain, by line count, team size, code quality, AI involvement and developer skill level.",
    component: MaintainabilityCalculator,
  },
  {
    id: "minimalism-calculator",
    title: "The Minimalism Calculator",
    category: CALCULATORS_CATEGORY,
    description:
      "How many of a thing you should own (board games, books, tools and more), based on how often you use it, how much you share, and what it costs to keep buying. Includes sharing and goal charts, a 10-year savings table and a link you can share.",
    component: MinimalismCalculator,
  },
  {
    id: "rule-of-authorship",
    title: "True Authors of DND",
    category: TABLETOP_CATEGORY,
    description:
      "Who wrote which rules and products of original Dungeons & Dragons (pre-1e): Gygax, Arneson, Kuntz, Kask, Ernie Gygax and others, based on the Arneson v. Gygax case file and TSR credits.",
    component: RuleOfAuthorship,
  },
  {
    id: "neuron-intelligence",
    title: "Neuron Intelligence Explorer",
    category: SCIENCE_CATEGORY,
    description:
      "Ranks animals by neuron count against body weight, with adjustable exponents: Neurons^x / Weight^w, then Score^k.",
    component: NeuronIntelligence,
  },
  {
    id: "economic-systems-map",
    title: "Economic Systems Map",
    category: TECH_CATEGORY,
    description:
      "A two-axis map of economic systems (orientation vs. size of power) the U.S. 1865-present, and where well-known figures sit.",
    component: EconomicSystemsMap,
  },
  {
    id: "dnd-sales",
    title: "DND Sales over Time",
    category: TABLETOP_CATEGORY,
    description:
      "Estimated lifetime Player's Handbook sales for each edition of D&D, from OD&D to the 2024 (5.5e) rules, with confidence ranges and sources.",
    component: DndSales,
  },
  {
    id: "tiny-mighty-bestiary",
    title: "Unofficial Bestiary for Tiny Mighty",
    category: TABLETOP_CATEGORY,
    description:
      "A bestiary created by Nathan Hoffman with AI, this is not an official Tiny Mighty project or endorsed in any way by my contributors. Classic fantasy creatures statted with the Tiny Mighty RPG combat table: health, defense, bonus, turns and powers.",
    component: TinyMightyBestiary,
  },
  {
    id: "all-intelligence",
    title: "All Intelligence",
    category: SCIENCE_CATEGORY,
    description:
      "A universal intelligence table for AI models and humans: 15 columns in 7 groups (thinking, knowledge, perception, action, learning, people, efficiency), combined with a geometric mean. Starts from BenchLM data, with adjustable handling of zero and unmeasured scores.",
    component: AllIntelligence,
  },
  {
    id: "astronomy-targets",
    title: "Amateur Astronomy Targets",
    category: SCIENCE_CATEGORY,
    description:
      "Popular northern hemisphere deep-sky targets ranked for a season, adjusted for your telescope's focal length and mirror or lens size.",
    component: AstronomyTargets,
  },
  {
    id: "weight-journey",
    title: "Weight Journey",
    category: SCIENCE_CATEGORY,
    description: "Personal daily weight table, gap-filled, with a trend curve and projection.",
    component: WeightJourney,
    unlisted: true,
  },
  {
    id: "top-rankings",
    title: "Top Rankings",
    category: TECH_CATEGORY,
    description:
      "Personal ranking lists (programming languages, board games, video games, favorite TV and movies, RPGs) scored on syntax, scaffolding, readability and more. Switch between lists with the buttons at the top.",
    component: TopRankings,
  },
  {
    id: "project-priority",
    title: "Code Project Index",
    category: TECH_CATEGORY,
    description:
      "My projects ranked by fun, usefulness, job value, difficulty, size, quality and status, with a code maintenance index (n-Factor) for the whole codebase.",
    component: ProjectPriority,
  },
  {
    id: "board-games",
    title: "Board Games by Weight",
    category: TECH_CATEGORY,
    description:
      "Thousands of BoardGameGeek games re-ranked for the weight (complexity) you like to play, so a light-game fan and a heavy-game fan each get their own list. Paged and searchable.",
    component: BoardGames,
  },
  {
    id: "code-quality-entropy",
    title: "Code Quality Entropy Model",
    category: TECH_CATEGORY,
    description:
      "A Monte Carlo simulation of how code quality drifts over many commits: every commit can help or hurt, and the more commits and the lower the quality, the likelier the damage. Tune commit impact, entropy and developer intuition.",
    component: CodeQualityEntropy,
  },
  {
    id: "american-wobble",
    title: "The American Wobble",
    category: SCIENCE_CATEGORY,
    description:
      "American society wobbles like a pendulum. Something set it swinging at the founding, and it has kept its own rhythm ever since. Ten cycles of highs and lows from 1752, a forecast to 2069, and a window-by-window look at the full turn from 2020.",
    component: AmericanWobble,
  },
  {
    id: "ralph-loops",
    title: "RalphLoops",
    category: TECH_CATEGORY,
    description: "Live status of my RalphLoops (login required).",
    component: RalphLoops,
    unlisted: true,
  },
];

/** Returns undefined instead of throwing for an unknown id, because a mistyped address is normal and the page can show a not-found message. */
export function findChart(identifier: string | undefined): ChartEntry | undefined {
  return charts.find((chart) => chart.id === identifier);
}
