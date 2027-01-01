import { useEffect, useState } from "react";

export default function Loader({ reduced, onDone }) {
  const [phase, setPhase] = useState(reduced ? "done" : "enter");

  useEffect(() => {
    if (reduced) {
      onDone();
      return undefined;
    }

    const timers = [
      window.setTimeout(() => setPhase("mark"), 180),
      window.setTimeout(() => setPhase("name"), 620),
      window.setTimeout(() => setPhase("meta"), 1280),
      window.setTimeout(() => setPhase("open"), 1980),
      window.setTimeout(() => {
        setPhase("done");
        onDone();
      }, 2860),
    ];

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduced, onDone]);

  if (phase === "done") return null;

  return (
    <div className={`loader is-${phase}`} aria-hidden="true">
      <div className="loader-panel loader-panel-left" />
      <div className="loader-panel loader-panel-right" />
      <div className="loader-core">
        <span className="loader-line" />
        <p className="loader-kicker">Ukrainian Village · Chicago</p>
        <h1 className="loader-name">
          <span>Fenn</span>
          <em>&</em>
          <span>Cole</span>
        </h1>
        <p className="loader-meta">Barbers · Est. 2017</p>
      </div>
    </div>
  );
}
