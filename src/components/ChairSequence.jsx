import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 32;
const SPIN_MS = 2600;
const TOOL_MS = 980;

const chairFrames = Array.from(
  { length: FRAME_COUNT },
  (_, index) => `/images/chair-anim/chair-${String(index).padStart(2, "0")}.webp`
);

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = resolve;
    image.src = src;
  });
}

export default function ChairSequence({ ready, reduced }) {
  const [frame, setFrame] = useState(0);
  const [phase, setPhase] = useState(reduced ? "settled" : "idle");
  const [loaded, setLoaded] = useState(false);
  const runRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    let cancelled = false;
    Promise.all(
      [...chairFrames, "/images/chair-anim/brush.webp", "/images/chair-anim/scissors.webp"].map(loadImage)
    ).then(() => {
      if (!cancelled) setLoaded(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const play = () => {
    if (reduced) return;
    const run = runRef.current + 1;
    runRef.current = run;
    window.cancelAnimationFrame(frameRef.current);
    setPhase("spinning");
    setFrame(0);

    const started = performance.now();
    const tick = (now) => {
      if (run !== runRef.current) return;
      const progress = Math.min(1, (now - started) / SPIN_MS);
      const eased = easeInOut(progress);
      const next = progress >= 1 ? 0 : Math.floor(eased * FRAME_COUNT) % FRAME_COUNT;
      setFrame(next);
      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(tick);
        return;
      }
      setPhase("tools");
      window.setTimeout(() => {
        if (run === runRef.current) setPhase("settled");
      }, TOOL_MS);
    };

    frameRef.current = window.requestAnimationFrame(tick);
  };

  useEffect(() => {
    if (reduced) {
      runRef.current += 1;
      window.cancelAnimationFrame(frameRef.current);
      setPhase("settled");
      setFrame(0);
      return undefined;
    }
    if (!ready || !loaded) return undefined;
    const timer = window.setTimeout(play, 420);
    return () => {
      window.clearTimeout(timer);
      runRef.current += 1;
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [ready, loaded, reduced]);

  return (
    <div className={`chair-stage is-${phase}${ready ? " is-ready" : ""}`}>
      <div className="chair-glow" aria-hidden="true" />
      <img
        className="chair-spin"
        src={chairFrames[frame]}
        alt="The Fenn and Cole barber chair"
      />
      <img className="tool tool-brush" src="/images/chair-anim/brush.webp" alt="" />
      <img className="tool tool-scissors" src="/images/chair-anim/scissors.webp" alt="" />
      {!reduced && phase === "settled" ? (
        <button className="chair-again" type="button" onClick={play}>
          Again
        </button>
      ) : null}
    </div>
  );
}
