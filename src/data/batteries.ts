import type { BatteryId, BatteryInfo, SubtestId, SubtestInfo } from "../types";

export const batteries: BatteryInfo[] = [
  {
    id: "verbal",
    title: "Verbal Battery",
    short: "Words",
    minutes: 30,
    summary:
      "Measures how well a student reasons with language: word relationships, vocabulary in context, and grouping words by a shared idea.",
    subtests: [
      {
        id: "verbal-analogies",
        title: "Verbal Analogies",
        summary: "Find how two words go together, then apply that same relationship to a new word.",
        how: "You are given a pair of words that are related, plus a third word. Choose the word that completes a second pair with the same kind of relationship.",
        tip: "Say the first pair as a sentence: “A glove is worn on a hand.” Then try that sentence with the third word.",
      },
      {
        id: "sentence-completion",
        title: "Sentence Completion",
        summary: "Use the whole sentence to choose the word or pair of words that makes the most sense.",
        how: "Read the sentence and try each option. The best answer fits the grammar, the meaning, and any signal words such as because, although, or unlike.",
        tip: "Look for cause, contrast, and purpose. Those little words often lock in the answer.",
      },
      {
        id: "verbal-classification",
        title: "Verbal Classification",
        summary: "Three words belong together. Pick the choice that belongs in the same group.",
        how: "Decide what the first three words have in common. Then choose the option that shares that same idea — not just a word that is loosely related.",
        tip: "The best category is usually precise: “kinds of fruit,” not just “things you eat.”",
      },
    ],
  },
  {
    id: "quantitative",
    title: "Quantitative Battery",
    short: "Numbers",
    minutes: 30,
    summary:
      "Measures number reasoning, not memorized math facts. Students look for rules, patterns, and missing values.",
    subtests: [
      {
        id: "number-analogies",
        title: "Number Analogies",
        summary: "Two number pairs follow a rule. Apply that rule to a third pair.",
        how: "Find how the first number becomes the second in each complete pair (add, multiply, square, or a two-step rule). Use the same rule on the last pair.",
        tip: "Check the rule on both given pairs before you commit. A real CCAT-style rule works for every pair.",
      },
      {
        id: "number-puzzles",
        title: "Number Puzzles",
        summary: "Solve for a missing number in an equation or a small set of related equations.",
        how: "Use the given numbers to work out each unknown. If there are symbols, find what each symbol stands for first.",
        tip: "Do one line at a time. Write the value of each shape before you tackle the question mark.",
      },
      {
        id: "number-series",
        title: "Number Series",
        summary: "A list of numbers follows a rule. Choose what comes next.",
        how: "Look at the gap between numbers, then check whether the gap itself is changing. The rule might add, subtract, multiply, or follow squares.",
        tip: "If adding the same amount does not work, try a growing gap, then doubling, then squares.",
      },
    ],
  },
  {
    id: "nonverbal",
    title: "Nonverbal Battery",
    short: "Figures",
    minutes: 30,
    summary:
      "Measures spatial and visual reasoning with shapes, independent of language. This battery is especially important for students who are stronger with pictures than with words.",
    subtests: [
      {
        id: "figure-classification",
        title: "Figure Classification",
        summary: "Three figures share a visual rule. Pick the figure that follows the same rule.",
        how: "Compare fill, number of sides, direction, inner marks, and how the shape is divided. Ignore things that change from figure to figure.",
        tip: "Name the rule in a short phrase: “all black,” “all four-sided,” or “all have a dot inside.”",
      },
      {
        id: "figure-matrices",
        title: "Figure Matrices",
        summary: "A grid of figures changes by a rule across each row or column. Find the missing piece.",
        how: "Study how the first row (or column) changes. The same change should apply to the next row. Size, fill, shape, count, and rotation are common rules.",
        tip: "Check both the row rule and the column rule. The correct answer satisfies both.",
      },
      {
        id: "paper-folding",
        title: "Paper Folding",
        summary: "A square of paper is folded and hole-punched. Choose how it looks when unfolded.",
        how: "Track each fold, then mirror every hole across each crease. A hole punched through stacked layers appears once in every layer.",
        tip: "Count the layers first. One hole through two layers becomes two holes; through four layers it becomes four.",
      },
    ],
  },
];

export function getBattery(id: BatteryId): BatteryInfo {
  const battery = batteries.find((item) => item.id === id);
  if (!battery) throw new Error(`Unknown battery: ${id}`);
  return battery;
}

export function getSubtest(id: SubtestId): { battery: BatteryInfo; subtest: SubtestInfo } {
  for (const battery of batteries) {
    const subtest = battery.subtests.find((item) => item.id === id);
    if (subtest) return { battery, subtest };
  }
  throw new Error(`Unknown subtest: ${id}`);
}

export const batteryLabel: Record<BatteryId, string> = {
  verbal: "Verbal",
  quantitative: "Quantitative",
  nonverbal: "Nonverbal",
};
