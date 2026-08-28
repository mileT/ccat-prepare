import { Link } from "react-router-dom";
import { GateLink } from "../components/GateLink";
import { batteries } from "../data/batteries";
import { useAuth } from "../lib/auth";

export function HomePage() {
  const { user } = useAuth();

  return (
    <div className="page">
      <p className="kicker">Canadian gifted-program screening</p>
      <h1 className="display">Practise the CCAT the way the exam is built.</h1>
      <p className="lead">
        The Canadian Cognitive Abilities Test (CCAT-7) is used by many school boards as a first step in
        gifted screening. It does not test classroom curriculum. It measures reasoning with words, numbers,
        and figures — in three batteries of about 30 minutes each. Sign in to open the question bank.
      </p>
      <div className="cta-row">
        {user ? (
          <>
            <Link className="btn btn-primary" to="/practice">
              Practise a section
            </Link>
            <Link className="btn btn-accent" to="/mock-tests">
              Take a mock exam
            </Link>
          </>
        ) : (
          <GateLink className="btn btn-primary" to="/practice">
            Sign in to practise
          </GateLink>
        )}
        <Link className="btn btn-ghost" to="/study">
          See how each question works
        </Link>
      </div>

      <section className="battery-grid">
        {batteries.map((battery) => (
          <article key={battery.id} className={`card battery-${battery.id}`}>
            <p className="card-num">{battery.minutes} min</p>
            <h2>{battery.title}</h2>
            <p>{battery.summary}</p>
            <ul className="subtest-list">
              {battery.subtests.map((subtest) => (
                <li key={subtest.id}>{subtest.title}</li>
              ))}
            </ul>
            <Link className="btn btn-ghost" to={`/study/${battery.id}`}>
              Open {battery.short.toLowerCase()} section
            </Link>
          </article>
        ))}
      </section>

      <section className="panel">
        <h2>What the real exam looks like</h2>
        <ol className="format-list">
          <li>Three batteries: Verbal, Quantitative, and Nonverbal — usually given in three sittings.</li>
          <li>About 90 minutes in total. Each battery is around 30 minutes.</li>
          <li>Multilevel form (Grade 3 and up) has about 170–176 questions; Primary (K–2) is shorter and more picture-based.</li>
          <li>Nine question types in all: three in each battery, matching the practice sections in this app.</li>
          <li>Boards use CCAT as a screener. Cutoffs vary; some look for high battery scores or a very high composite before further testing.</li>
        </ol>
      </section>

      <p className="disclaimer">
        This app is independent practice material. It cannot predict a school-board score or gifted placement.
        Always follow your board’s screening process. Practice questions stay behind sign-in.
      </p>
    </div>
  );
}
