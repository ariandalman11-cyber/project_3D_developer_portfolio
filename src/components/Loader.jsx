import { useEffect, useState } from "react";

export default function Loader({ reduced, onDone }) {
  const [phase, setPhase] = useState(reduced ? "done" : "enter");

  useEffect(() => {
    if (reduced) {
      onDone();
      return undefined;
    }

    const timers = [
      window.setTimeout(() => setPhase("mark"), 220),
      window.setTimeout(() => setPhase("name"), 780),
      window.setTimeout(() => setPhase("meta"), 1580),
      window.setTimeout(() => setPhase("hold"), 2140),
      window.setTimeout(() => setPhase("open"), 2680),
      window.setTimeout(() => {
        setPhase("done");
        onDone();
      }, 3720),
    ];

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [reduced, onDone]);

  if (phase === "done") return null;

  return (
    <div className={`loader is-${phase}`} aria-hidden="true">
      <div className="loader-panel loader-panel-left" />
      <div className="loader-panel loader-panel-right" />
      <span className="loader-seam" />
      <div className="loader-core">
        <span className="loader-line" />
        <p className="loader-kicker">Ukrainian Village · Chicago</p>
        <h1 className="loader-name">
          <span className="clip">
            <span>Fenn</span>
          </span>
          <em className="clip">
            <span>&</span>
          </em>
          <span className="clip">
            <span>Cole</span>
          </span>
        </h1>
        <p className="loader-meta">Barbers · Est. 2017</p>
        <span className="loader-rule" />
      </div>
    </div>
  );
}
