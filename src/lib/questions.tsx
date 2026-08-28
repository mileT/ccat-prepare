import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { BatteryId, Question, SubtestId } from "../types";

type QuestionBank = {
  questions: Question[];
  getQuestion: (id: string) => Question | undefined;
  questionsByBattery: (battery: BatteryId) => Question[];
  questionsBySubtest: (subtest: SubtestId) => Question[];
};

const QuestionsContext = createContext<QuestionBank | null>(null);

export function QuestionsProvider({ children }: { children: ReactNode }) {
  const [bank, setBank] = useState<QuestionBank | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    import("../data/questions")
      .then((mod) => {
        if (cancelled) return;
        setBank({
          questions: mod.questions,
          getQuestion: mod.getQuestion,
          questionsByBattery: mod.questionsByBattery,
          questionsBySubtest: mod.questionsBySubtest,
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(() => bank, [bank]);

  if (failed) {
    return (
      <div className="page">
        <h1>Could not load questions</h1>
        <p className="meta">Refresh the page and try again.</p>
      </div>
    );
  }

  if (!value) {
    return (
      <div className="page">
        <p className="kicker">Signed in</p>
        <h1>Loading questions…</h1>
      </div>
    );
  }

  return <QuestionsContext.Provider value={value}>{children}</QuestionsContext.Provider>;
}

export function useQuestions(): QuestionBank {
  const context = useContext(QuestionsContext);
  if (!context) throw new Error("useQuestions must be used within QuestionsProvider");
  return context;
}
