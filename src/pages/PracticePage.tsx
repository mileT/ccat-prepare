import { Link } from "react-router-dom";
import { batteries } from "../data/batteries";
import { useQuestions } from "../lib/questions";

export function PracticePage() {
  const { questions, questionsByBattery, questionsBySubtest } = useQuestions();

  return (
    <div className="page">
      <h1>Practice</h1>
      <p className="lead">
        Untimed questions with an explanation after each check. Start with one subtest, then mix a whole
        battery, then try a mixed set.
      </p>
      <div className="card-grid">
        <article className="card card-featured">
          <h2>Mixed warm-up</h2>
          <p>Nine questions, one from the full bank, shuffled across batteries.</p>
          <p className="meta">{Math.min(9, questions.length)} questions</p>
          <Link className="btn btn-accent" to="/quiz?kind=practice&fresh=1">
            Start mixed practice
          </Link>
        </article>
        {batteries.map((battery) => (
          <article key={battery.id} className="card">
            <h2>{battery.title}</h2>
            <p>{battery.summary}</p>
            <p className="meta">{questionsByBattery(battery.id).length} questions</p>
            <Link className="btn btn-primary" to={`/quiz?kind=practice&battery=${battery.id}&fresh=1`}>
              Practise {battery.short.toLowerCase()}
            </Link>
          </article>
        ))}
      </div>
      {batteries.map((battery) => (
        <section key={battery.id}>
          <h2>{battery.title}</h2>
          <ul className="plain-list">
            {battery.subtests.map((subtest) => (
              <li key={subtest.id}>
                <Link to={`/quiz?kind=practice&subtest=${subtest.id}&fresh=1`}>
                  {subtest.title} · {questionsBySubtest(subtest.id).length} questions
                </Link>
                <span className="meta"> — {subtest.summary}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
