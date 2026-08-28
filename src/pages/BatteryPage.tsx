import { Link, useParams } from "react-router-dom";
import { GateLink } from "../components/GateLink";
import { batteries, getBattery } from "../data/batteries";
import { useAuth } from "../lib/auth";
import type { BatteryId } from "../types";

export function BatteryPage() {
  const { user } = useAuth();
  const { batteryId = "verbal" } = useParams();
  const known = batteries.some((battery) => battery.id === batteryId);
  const battery = getBattery(known ? (batteryId as BatteryId) : "verbal");

  return (
    <div className="page">
      <p className="kicker">{battery.minutes}-minute battery</p>
      <h1>{battery.title}</h1>
      <p className="lead">{battery.summary}</p>
      <div className="cta-row">
        <GateLink className="btn btn-primary" to={`/quiz?kind=practice&battery=${battery.id}&fresh=1`}>
          {user ? "Practise this battery" : "Sign in to practise"}
        </GateLink>
        <GateLink className="btn btn-accent" to={`/quiz?kind=mock-battery&battery=${battery.id}&timed=1&fresh=1`}>
          {user ? "Timed battery mock" : "Sign in for a timed mock"}
        </GateLink>
      </div>
      {battery.subtests.map((subtest) => (
        <section key={subtest.id} className="panel subtest-panel">
          <h2>{subtest.title}</h2>
          <p>{subtest.how}</p>
          <p>
            <strong>Strategy: </strong>
            {subtest.tip}
          </p>
          <GateLink className="btn btn-ghost" to={`/quiz?kind=practice&subtest=${subtest.id}&fresh=1`}>
            {user ? `Practise ${subtest.title.toLowerCase()}` : "Sign in to open questions"}
          </GateLink>
        </section>
      ))}
      <p>
        <Link to="/study">All sections</Link>
      </p>
    </div>
  );
}
