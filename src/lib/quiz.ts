import type {
  ActiveQuiz,
  BatteryId,
  ProgressState,
  Question,
  QuizConfig,
  QuizKind,
  QuizResult,
  SubtestId,
} from "../types";
import { batteries } from "../data/batteries";

const emptyProgress = (): ProgressState => ({ results: [] });

function progressKey(uid: string): string {
  return `ccat-prepare-progress:${uid}`;
}

function quizKey(uid: string): string {
  return `ccat-prepare-active-quiz:${uid}`;
}

function lastResultKey(uid: string): string {
  return `ccat-prepare-last-result:${uid}`;
}

export function loadProgress(uid: string): ProgressState {
  try {
    const raw = localStorage.getItem(progressKey(uid));
    if (!raw) return emptyProgress();
    const parsed = JSON.parse(raw) as ProgressState;
    return { results: parsed.results ?? [] };
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(uid: string, next: ProgressState): void {
  localStorage.setItem(progressKey(uid), JSON.stringify(next));
}

export function saveResult(uid: string, result: QuizResult): ProgressState {
  const current = loadProgress(uid);
  current.results = [result, ...current.results].slice(0, 24);
  saveProgress(uid, current);
  sessionStorage.setItem(lastResultKey(uid), JSON.stringify(result));
  return current;
}

export function loadLastResult(uid: string, id: string): QuizResult | null {
  const fromStore = loadProgress(uid).results.find((result) => result.id === id);
  if (fromStore) return fromStore;
  try {
    const raw = sessionStorage.getItem(lastResultKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as QuizResult;
    return parsed.id === id ? parsed : null;
  } catch {
    return null;
  }
}

export function loadActiveQuiz(uid: string): ActiveQuiz | null {
  try {
    const raw = sessionStorage.getItem(quizKey(uid));
    return raw ? (JSON.parse(raw) as ActiveQuiz) : null;
  } catch {
    return null;
  }
}

export function saveActiveQuiz(uid: string, quiz: ActiveQuiz | null): void {
  if (!quiz) {
    sessionStorage.removeItem(quizKey(uid));
    return;
  }
  sessionStorage.setItem(quizKey(uid), JSON.stringify(quiz));
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick(ids: string[], count: number): string[] {
  return shuffle(ids).slice(0, Math.min(count, ids.length));
}

function bySubtest(all: Question[], subtest: SubtestId): Question[] {
  return all.filter((question) => question.subtest === subtest);
}

function byBattery(all: Question[], battery: BatteryId): Question[] {
  return all.filter((question) => question.battery === battery);
}

export function durationFor(kind: QuizKind, timed: boolean, questionCount: number): number | null {
  if (!timed) return null;
  if (kind === "mock-full") return 20 * 60 * 1000;
  if (kind === "mock-battery") return 8 * 60 * 1000;
  if (kind === "mock-subtest") return Math.max(4, questionCount) * 45 * 1000;
  return null;
}

export function createQuiz(config: QuizConfig, all: Question[]): ActiveQuiz {
  let questionIds: string[] = [];

  if (config.kind === "mock-full") {
    questionIds = batteries.flatMap((battery) =>
      battery.subtests.flatMap((subtest) => pick(bySubtest(all, subtest.id).map((q) => q.id), 3)),
    );
  } else if (config.kind === "mock-battery" && config.batteryId) {
    const battery = batteries.find((item) => item.id === config.batteryId);
    questionIds = (battery?.subtests ?? []).flatMap((subtest) => pick(bySubtest(all, subtest.id).map((q) => q.id), 3));
  } else if (config.subtestId) {
    questionIds = shuffle(bySubtest(all, config.subtestId).map((q) => q.id));
  } else if (config.batteryId) {
    questionIds = shuffle(byBattery(all, config.batteryId).map((q) => q.id));
  } else {
    questionIds = shuffle(all.map((q) => q.id)).slice(0, 9);
  }

  return {
    id: crypto.randomUUID(),
    config,
    questionIds,
    answers: questionIds.map((questionId) => ({ questionId, selected: null })),
    startedAt: Date.now(),
    durationMs: durationFor(config.kind, config.timed, questionIds.length),
    index: 0,
  };
}

export function scoreQuiz(quiz: ActiveQuiz, all: Question[]): QuizResult {
  const answers = quiz.answers.map((answer) => {
    const question = all.find((item) => item.id === answer.questionId);
    const correct = question != null && answer.selected === question.answer;
    return { questionId: answer.questionId, selected: answer.selected, correct };
  });

  const batteriesScore = (["verbal", "quantitative", "nonverbal"] as BatteryId[])
    .map((battery) => {
      const group = answers.filter((answer) => all.find((q) => q.id === answer.questionId)?.battery === battery);
      return { battery, correct: group.filter((a) => a.correct).length, total: group.length };
    })
    .filter((row) => row.total > 0);

  const subtestIds = [
    ...new Set(answers.map((answer) => all.find((q) => q.id === answer.questionId)?.subtest).filter(Boolean)),
  ] as SubtestId[];
  const subtests = subtestIds.map((subtest) => {
    const group = answers.filter((answer) => all.find((q) => q.id === answer.questionId)?.subtest === subtest);
    return { subtest, correct: group.filter((a) => a.correct).length, total: group.length };
  });

  return {
    id: quiz.id,
    kind: quiz.config.kind,
    finishedAt: Date.now(),
    timed: quiz.config.timed,
    batteryId: quiz.config.batteryId,
    subtestId: quiz.config.subtestId,
    correct: answers.filter((a) => a.correct).length,
    total: answers.length,
    batteries: batteriesScore,
    subtests,
    answers,
  };
}
