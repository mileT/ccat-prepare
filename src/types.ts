export type BatteryId = "verbal" | "quantitative" | "nonverbal";

export type SubtestId =
  | "verbal-analogies"
  | "sentence-completion"
  | "verbal-classification"
  | "number-analogies"
  | "number-puzzles"
  | "number-series"
  | "figure-classification"
  | "figure-matrices"
  | "paper-folding";

export type Fill = "black" | "white" | "gray" | "none" | "hatch";

export type ShapeName =
  | "circle"
  | "square"
  | "triangle"
  | "diamond"
  | "star"
  | "hexagon"
  | "plus"
  | "arrow"
  | "rect"
  | "oval"
  | "pentagon";

export type Mark = {
  shape: ShapeName;
  fill?: Fill;
  size?: number;
  x?: number;
  y?: number;
  rotate?: number;
};

export type FigureSpec = {
  marks?: Mark[];
  split?: "h" | "v" | "d1" | "d2";
  splitFills?: [Fill, Fill];
  holes?: { x: number; y: number; r?: number }[];
};

export type FoldStep = {
  x: number;
  y: number;
  w: number;
  h: number;
  foldLine?: "h" | "v";
  foldArrow?: "up" | "down" | "left" | "right";
  holes?: { x: number; y: number }[];
};

export type Visual =
  | { kind: "figure"; spec: FigureSpec }
  | { kind: "row"; figures: FigureSpec[] }
  | { kind: "matrix"; cells: (FigureSpec | null)[][] }
  | { kind: "fold"; steps: FoldStep[] };

export type Choice = {
  text?: string;
  visual?: Visual;
};

export type Question = {
  id: string;
  battery: BatteryId;
  subtest: SubtestId;
  prompt: string;
  analogy?: { a: string; b: string; c: string };
  words?: string[];
  pairs?: { from: string; to: string }[];
  series?: string[];
  puzzle?: string[][];
  visual?: Visual;
  choices: Choice[];
  answer: number;
  explain: string;
};

export type SubtestInfo = {
  id: SubtestId;
  title: string;
  summary: string;
  how: string;
  tip: string;
};

export type BatteryInfo = {
  id: BatteryId;
  title: string;
  short: string;
  minutes: number;
  summary: string;
  subtests: SubtestInfo[];
};

export type QuizKind = "practice" | "mock-full" | "mock-battery" | "mock-subtest";

export type QuizConfig = {
  kind: QuizKind;
  timed: boolean;
  batteryId?: BatteryId;
  subtestId?: SubtestId;
};

export type QuizQuestionState = {
  questionId: string;
  selected: number | null;
};

export type ActiveQuiz = {
  id: string;
  config: QuizConfig;
  questionIds: string[];
  answers: QuizQuestionState[];
  startedAt: number;
  durationMs: number | null;
  index: number;
};

export type BatteryScore = {
  battery: BatteryId;
  correct: number;
  total: number;
};

export type SubtestScore = {
  subtest: SubtestId;
  correct: number;
  total: number;
};

export type QuizResult = {
  id: string;
  kind: QuizKind;
  finishedAt: number;
  timed: boolean;
  batteryId?: BatteryId;
  subtestId?: SubtestId;
  correct: number;
  total: number;
  batteries: BatteryScore[];
  subtests: SubtestScore[];
  answers: { questionId: string; selected: number | null; correct: boolean }[];
};

export type ProgressState = {
  results: QuizResult[];
};
