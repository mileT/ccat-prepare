import type { BatteryId, Question, SubtestId } from "../types";
import { nonverbalQuestions } from "./nonverbal";
import { quantitativeQuestions } from "./quantitative";
import { verbalQuestions } from "./verbal";

export const questions: Question[] = [...verbalQuestions, ...quantitativeQuestions, ...nonverbalQuestions];

export function getQuestion(id: string): Question | undefined {
  return questions.find((question) => question.id === id);
}

export function questionsByBattery(battery: BatteryId): Question[] {
  return questions.filter((question) => question.battery === battery);
}

export function questionsBySubtest(subtest: SubtestId): Question[] {
  return questions.filter((question) => question.subtest === subtest);
}
