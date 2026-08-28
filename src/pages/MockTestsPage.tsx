import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { batteries, getSubtest } from "../data/batteries";
import { useAuth } from "../lib/auth";
import { loadProgress } from "../lib/quiz";

function formatWhen(ts: number): string {
  return new Intl.DateTimeFormat("en-CA", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(ts);
}

export function MockTestsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [timed, setTimed] = useState(true);
  const progress = user ? loadProgress(user.uid) : { results: [] };
  const mocks = progress.results.filter((result) => result.kind.startsWith("mock"));

  const start = (query: string) => {
    const params = new URLSearchParams(query);
    params.set("timed", timed ? "1" : "0");
    params.set("fresh", "1");
    navigate(`/quiz?${params.toString()}`);
  };

  return (
    <div className="page">
      <h1>Mock exams</h1>
      <p className="lead">
        Shorter than the real 90-minute CCAT, but built from the same nine question types. Use a timer to
        practise finishing a section without lingering.
      </p>
      <label className="toggle">
        <input type="checkbox" checked={timed} onChange={(event) => setTimed(event.target.checked)} />
        {timed ? "Timed (recommended)" : "Untimed"}
      </label>
      <div className="card-grid">
        <article className="card card-featured">
          <h2>Full practice exam</h2>
          <p>27 questions: 3 from each of the 9 subtests, covering all three batteries.</p>
          <p className="meta">{timed ? "20 minutes" : "Untimed"}</p>
          <button type="button" className="btn btn-accent" onClick={() => start("kind=mock-full")}>
            Start full mock
          </button>
        </article>
        {batteries.map((battery) => (
          <article key={battery.id} className="card">
            <h2>{battery.title}</h2>
            <p>9 questions, 3 from each subtest in this battery.</p>
            <p className="meta">{timed ? "8 minutes" : "Untimed"}</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => start(`kind=mock-battery&battery=${battery.id}`)}
            >
              Start {battery.short.toLowerCase()} mock
            </button>
          </article>
        ))}
      </div>
      <section>
        <h2>Recent attempts</h2>
        {mocks.length === 0 ? (
          <p className="meta">No mock exams yet. Finish one to see a battery-by-battery breakdown.</p>
        ) : (
          <ul className="history">
            {mocks.map((result) => {
              const label =
                result.kind === "mock-full"
                  ? "Full exam"
                  : result.batteryId
                    ? batteries.find((battery) => battery.id === result.batteryId)?.title
                    : result.subtestId
                      ? getSubtest(result.subtestId).subtest.title
                      : "Mock";
              const pct = Math.round((result.correct / Math.max(result.total, 1)) * 100);
              return (
                <li key={result.id}>
                  <span className={pct >= 80 ? "pill pill-ok" : "pill"}>{pct}%</span>
                  <span>
                    {label} · {result.correct}/{result.total}
                  </span>
                  <span className="meta">{formatWhen(result.finishedAt)}</span>
                  <Link to={`/results/${result.id}`}>Review</Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <p>
        <Link to="/practice">Or practise one subtest at a time</Link>
      </p>
    </div>
  );
}
