import { Link } from "react-router-dom";
import { GateLink } from "../components/GateLink";
import { batteries } from "../data/batteries";
import { useAuth } from "../lib/auth";

export function StudyPage() {
  const { user } = useAuth();

  return (
    <div className="page">
      <p className="kicker">Nine question types</p>
      <h1>How the CCAT is divided</h1>
      <p className="lead">
        Learn each battery, then try its three subtests. The real exam uses these same nine formats. Knowing
        what a question is asking is half the work. Actual practice items open after you sign in.
      </p>
      {batteries.map((battery) => (
        <section key={battery.id} className="study-block">
          <div className="study-head">
            <div>
              <p className="kicker">{battery.minutes} minutes</p>
              <h2>{battery.title}</h2>
              <p className="meta">{battery.summary}</p>
            </div>
            <Link className="btn btn-primary" to={`/study/${battery.id}`}>
              Study this battery
            </Link>
          </div>
          <div className="card-grid">
            {battery.subtests.map((subtest) => (
              <article key={subtest.id} className="card">
                <h3>{subtest.title}</h3>
                <p>{subtest.summary}</p>
                <GateLink className="btn btn-ghost" to={`/quiz?kind=practice&subtest=${subtest.id}&fresh=1`}>
                  {user ? "Practise" : "Sign in to practise"}
                </GateLink>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
