import { VisualView } from "./FigureView";
import type { Question } from "../types";

export function QuestionStem({ question }: { question: Question }) {
  return (
    <div className="stem">
      {question.analogy ? (
        <p className="analogy">
          <span>
            {question.analogy.a} <em>→</em> {question.analogy.b}
          </span>
          <span className="colon">:</span>
          <span>
            {question.analogy.c} <em>→</em> ?
          </span>
        </p>
      ) : null}
      {question.words ? (
        <p className="word-row">
          {question.words.map((word, i) => (
            <span key={word}>
              {i > 0 ? <span className="dot">·</span> : null}
              {word}
            </span>
          ))}
        </p>
      ) : null}
      {question.pairs ? (
        <p className="pair-row">
          {question.pairs.map((pair) => (
            <span key={`${pair.from}-${pair.to}`} className="pair">
              [ {pair.from} → {pair.to} ]
            </span>
          ))}
        </p>
      ) : null}
      {question.series ? (
        <p className="series-row">
          {question.series.map((n, i) => (
            <span key={`${n}-${i}`} className={n === "?" ? "is-missing" : undefined}>
              {n}
            </span>
          ))}
        </p>
      ) : null}
      {question.puzzle ? (
        <div className="puzzle">
          {question.puzzle.map((row, i) => (
            <div key={i} className="puzzle-row">
              {row.map((cell, j) => (
                <span key={j} className={cell === "?" ? "is-missing" : undefined}>
                  {cell}
                </span>
              ))}
            </div>
          ))}
        </div>
      ) : null}
      {question.visual ? <VisualView visual={question.visual} size={question.visual.kind === "fold" ? 120 : 100} /> : null}
    </div>
  );
}

export function ChoiceLabel({ question, index }: { question: Question; index: number }) {
  const choice = question.choices[index];
  if (choice.visual) {
    return <VisualView visual={choice.visual} size={82} />;
  }
  return <span>{choice.text}</span>;
}
