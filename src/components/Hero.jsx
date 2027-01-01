import { shop } from "../data.js";
import ChairSequence from "./ChairSequence.jsx";

export default function Hero({ ready, reduced, onNavigate }) {
  return (
    <section className={`hero ${ready ? "is-ready" : ""}`} id="top">
      <div className="hero-media">
        <div className="hero-shift" data-parallax="36">
          <img src="/images/room.jpg" alt="The Fenn and Cole floor, warm lamps over the brick wall" />
        </div>
        <div className="hero-shade" />
      </div>

      <ChairSequence ready={ready} reduced={reduced} />

      <div className="hero-copy">
        <p className="eyebrow">Barbers · {shop.neighborhood}</p>
        <h1>
          <span className="clip">
            <span>The chair</span>
          </span>
          <span className="clip">
            <span>is yours.</span>
          </span>
        </h1>
        <p className="hero-lead">
          {shop.name} is a neighborhood shop for cuts, fades, beard work, and a proper
          hot-towel shave. Appointments only. No rush in the chair.
        </p>
        <div className="hero-actions">
          <a
            className="btn btn-brass"
            href="#book"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("#book");
            }}
          >
            Reserve a chair
          </a>
          <a
            className="btn btn-ghost"
            href="#services"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("#services");
            }}
          >
            See the menu
          </a>
        </div>
      </div>

      <div className="hero-foot">
        <span>927 N California Ave</span>
        <span>Tue–Sun</span>
        <span className={reduced ? "" : "hero-scroll"}>Scroll</span>
      </div>
    </section>
  );
}
