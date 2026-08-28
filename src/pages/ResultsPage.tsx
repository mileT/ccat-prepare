import { Link, useParams } from "react-router-dom";
import { ChoiceLabel, QuestionStem } from "../components/QuestionStem";
import { batteryLabel, getSubtest } from "../data/batteries";
import { useAuth } from "../lib/auth";
import { useQuestions } from "../lib/questions";
import { loadLastResult } from "../lib/quiz";

export function ResultsPage() {
  const { user } = useAuth();
  const { getQuestion } = useQuestions();
  const { resultId = "" } = useParams();
  const result = user ? loadLastResult(user.uid, resultId) : null;

  if (!result) {
    return (
      <div className="page">
        <h1>Results</h1>
        <p>That attempt could not be found.</p>
        <Link to="/mock-tests">Back to mock exams</Link>
      </div>
    );
  }

  const pct = Math.round((result.correct / Math.max(result.total, 1)) * 100);
  const isMock = result.kind.startsWith("mock");
  const missed = result.answers.filter((answer) => !answer.correct);
  const skipped = result.answers.filter((answer) => answer.selected == null);

  return (
    <div className="page">
      <p className="kicker">{isMock ? "Mock exam" : "Practice"}</p>
      <h1>
        {result.correct}/{result.total} correct
      </h1>
      <p className="meta">
        {pct}% overall. School boards often look for scores in the top few percent on the real CCAT; this
        practice set is for familiarity, not a predicted percentile.
      </p>
      <div className="score-row">
        {result.batteries.map((row) => (
          <div key={row.battery} className={row.correct / row.total >= 0.8 ? "score ok" : "score no"}>
            <span>{batteryLabel[row.battery]}</span>
            <strong>
              {row.correct}/{row.total}
            </strong>
          </div>
        ))}
        <div className={missed.length === 0 ? "score ok" : "score no"}>
          <span>Missed</span>
          <strong>
            {missed.length}/{result.total}
          </strong>
        </div>
        <div className="score">
          <span>Overall</span>
          <strong>{pct}%</strong>
        </div>
      </div>
      {missed.length > 0 ? (
        <p className="missed-jump">
          {missed.length === 1 ? "1 question was wrong or skipped." : `${missed.length} questions were wrong or skipped.`}
          {skipped.length > 0 ? ` ${skipped.length} skipped.` : null}{" "}
          Highlighted in red below.
        </p>
      ) : (
        <p className="meta">Every question in this attempt was correct.</p>
      )}
      {result.subtests.length > 1 ? (
        <ul className="plain-list">
          {result.subtests.map((row) => (
            <li key={row.subtest}>
              {getSubtest(row.subtest).subtest.title}: {row.correct}/{row.total}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="cta-row">
        <Link className="btn btn-accent" to="/mock-tests">
          Another mock
        </Link>
        <Link className="btn btn-ghost" to="/practice">
          Practise a weak section
        </Link>
      </div>
      <h2>Review</h2>
      <ol className="review">
        {result.answers.map((answer, index) => {
          const question = getQuestion(answer.questionId);
          if (!question) return null;
          const visualChoices = question.choices.some((choice) => choice.visual);
          const status = answer.correct ? "Correct" : answer.selected == null ? "Skipped" : "Incorrect";
          return (
            <li
              key={answer.questionId}
              id={`review-${index + 1}`}
              className={answer.correct ? "ok" : "no"}
            >
              <p className="review-head">
                <strong>
                  {index + 1}. {getSubtest(question.subtest).subtest.title}
                </strong>
                <span className={answer.correct ? "pill pill-ok" : "pill pill-no"}>{status}</span>
              </p>
              <p>{question.prompt}</p>
              <QuestionStem question={question} />
              <div className={visualChoices ? "choices choices-visual" : "choices"}>
                {question.choices.map((choice, choiceIndex) => {
                  const letter = String.fromCharCode(65 + choiceIndex);
                  const isCorrect = choiceIndex === question.answer;
                  const isPicked = answer.selected === choiceIndex;
                  let className = "choice review-choice";
                  if (isCorrect) className += " is-right";
                  if (isPicked && !answer.correct) className += " is-wrong";
                  if (isPicked) className += " is-sel";
                  return (
                    <div key={`${letter}-${choice.text ?? choiceIndex}`} className={className}>
                      <span className="letter">{letter}</span>
                      <ChoiceLabel question={question} index={choiceIndex} />
                      {isPicked && !isCorrect ? <span className="choice-tag">Your answer</span> : null}
                      {isCorrect ? (
                        <span className="choice-tag choice-tag-ok">{isPicked ? "Your answer · Correct" : "Correct"}</span>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              <p className="meta">{question.explain}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
