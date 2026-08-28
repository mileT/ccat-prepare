import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ChoiceLabel, QuestionStem } from "../components/QuestionStem";
import { getSubtest } from "../data/batteries";
import { useAuth } from "../lib/auth";
import { useQuestions } from "../lib/questions";
import { createQuiz, loadActiveQuiz, saveActiveQuiz, saveResult, scoreQuiz } from "../lib/quiz";
import type { ActiveQuiz, BatteryId, QuizKind, SubtestId } from "../types";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function QuizPage() {
  const { user } = useAuth();
  const { questions, getQuestion } = useQuestions();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [quiz, setQuiz] = useState<ActiveQuiz | null>(null);
  const [checked, setChecked] = useState(false);
  const [now, setNow] = useState(Date.now());

  const kind = (params.get("kind") ?? "practice") as QuizKind;
  const timed = params.get("timed") === "1";
  const batteryId = (params.get("battery") as BatteryId | null) ?? undefined;
  const subtestId = (params.get("subtest") as SubtestId | null) ?? undefined;
  const fresh = params.get("fresh") === "1";
  const isPractice = kind === "practice";
  const uid = user?.uid;

  useEffect(() => {
    if (!uid) return;
    const existing = loadActiveQuiz(uid);
    const sameConfig =
      existing &&
      existing.config.kind === kind &&
      existing.config.timed === timed &&
      existing.config.batteryId === batteryId &&
      existing.config.subtestId === subtestId &&
      !fresh;
    if (sameConfig && existing) {
      setQuiz(existing);
      return;
    }
    const next = createQuiz({ kind, timed, batteryId, subtestId }, questions);
    saveActiveQuiz(uid, next);
    setQuiz(next);
  }, [uid, kind, timed, batteryId, subtestId, fresh, questions]);

  useEffect(() => {
    if (!quiz?.durationMs) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [quiz?.durationMs]);

  const remaining = useMemo(() => {
    if (!quiz?.durationMs) return null;
    return Math.max(0, quiz.startedAt + quiz.durationMs - now);
  }, [quiz, now]);

  const finish = (current: ActiveQuiz) => {
    if (!uid) return;
    const result = scoreQuiz(current, questions);
    saveResult(uid, result);
    saveActiveQuiz(uid, null);
    navigate(`/results/${result.id}`, { replace: true });
  };

  useEffect(() => {
    if (remaining === 0 && quiz) finish(quiz);
    // finish uses latest quiz/user/questions
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining]);

  if (!quiz) return <div className="page">Loading questions…</div>;

  const question = getQuestion(quiz.questionIds[quiz.index]);
  if (!question) return null;

  const selected = quiz.answers[quiz.index]?.selected ?? null;
  const last = quiz.index === quiz.questionIds.length - 1;
  const subtest = getSubtest(question.subtest);

  const persist = (next: ActiveQuiz) => {
    if (!uid) return;
    setQuiz(next);
    saveActiveQuiz(uid, next);
  };

  const choose = (index: number) => {
    const answers = quiz.answers.map((answer, i) => (i === quiz.index ? { ...answer, selected: index } : answer));
    persist({ ...quiz, answers });
    if (isPractice) setChecked(false);
  };

  const minutes = remaining != null ? Math.floor(remaining / 60000) : 0;
  const seconds = remaining != null ? Math.floor((remaining % 60000) / 1000) : 0;
  const visualChoices = question.choices.some((choice) => choice.visual);

  return (
    <div className="page quiz">
      <div className="quiz-bar">
        <p>
          Question {quiz.index + 1} of {quiz.questionIds.length}
          <span className="pill">{subtest.subtest.title}</span>
        </p>
        {remaining != null ? (
          <p className="timer">
            {pad(minutes)}:{pad(seconds)}
          </p>
        ) : null}
        <Link to={isPractice ? "/practice" : "/mock-tests"} className="quiet">
          Exit
        </Link>
      </div>
      <div className="progress-track" aria-hidden="true">
        <span style={{ width: `${((quiz.index + 1) / quiz.questionIds.length) * 100}%` }} />
      </div>
      <p className="prompt">{question.prompt}</p>
      <QuestionStem question={question} />
      <div className={visualChoices ? "choices choices-visual" : "choices"}>
        {question.choices.map((choice, index) => {
          const letter = String.fromCharCode(65 + index);
          const isSel = selected === index;
          const show = isPractice && checked;
          const isCorrect = index === question.answer;
          let className = "choice";
          if (isSel) className += " is-sel";
          if (show && isCorrect) className += " is-right";
          if (show && isSel && !isCorrect) className += " is-wrong";
          return (
            <button type="button" key={`${letter}-${choice.text ?? index}`} className={className} onClick={() => choose(index)}>
              <span className="letter">{letter}</span>
              <ChoiceLabel question={question} index={index} />
            </button>
          );
        })}
      </div>
      {isPractice && checked ? (
        <div className={selected === question.answer ? "explain ok" : "explain no"}>
          <strong>{selected === question.answer ? "Correct" : "Not quite"}</strong>
          <p>{question.explain}</p>
        </div>
      ) : null}
      <div className="cta-row">
        <button
          type="button"
          className="btn btn-ghost"
          disabled={quiz.index === 0}
          onClick={() => {
            setChecked(false);
            persist({ ...quiz, index: quiz.index - 1 });
          }}
        >
          Back
        </button>
        {isPractice && !checked ? (
          <button type="button" className="btn btn-primary" disabled={selected == null} onClick={() => setChecked(true)}>
            Check
          </button>
        ) : last ? (
          <button type="button" className="btn btn-accent" onClick={() => finish(quiz)}>
            Submit
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setChecked(false);
              persist({ ...quiz, index: quiz.index + 1 });
            }}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
}
