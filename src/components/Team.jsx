import { barbers } from "../data.js";

export default function Team() {
  return (
    <section className="team" id="team">
      <div className="section-head">
        <p className="eyebrow reveal">The floor</p>
        <h2 className="reveal">Four barbers. One standard.</h2>
      </div>
      <div className="team-grid">
        {barbers.map((barber, index) => (
          <article key={barber.id} className="team-card reveal" style={{ transitionDelay: `${index * 70}ms` }}>
            <span className="team-index">{String(index + 1).padStart(2, "0")}</span>
            <h3>{barber.name}</h3>
            <p className="team-role">
              {barber.role} · {barber.focus}
            </p>
            <p>{barber.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
