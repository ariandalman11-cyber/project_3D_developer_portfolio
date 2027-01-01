import { hours, hoursForDate, shop } from "../data.js";

export default function Visit() {
  const today = hoursForDate(new Date()).day;

  return (
    <section className="visit" id="visit">
      <div className="visit-copy">
        <p className="eyebrow reveal">Visit</p>
        <h2 className="reveal">Find the door on California.</h2>
        <p className="reveal">
          {shop.address}
          <br />
          {shop.zip}
        </p>
        <p className="reveal">
          Two blocks south of the Ukrainian Village gate. Street parking on Iowa and
          Walton. The California Blue Line stop is a four-minute walk.
        </p>
        <p className="reveal visit-contact">
          <a href={`tel:${shop.phone.replace(/[^\d]/g, "")}`}>{shop.phone}</a>
          <a href={`mailto:${shop.email}`}>{shop.email}</a>
        </p>
      </div>
      <div className="visit-hours reveal">
        <p className="eyebrow">Hours</p>
        <ul>
          {hours.map((entry, index) => (
            <li
              key={entry.day}
              className={entry.day === today ? "is-today" : ""}
              style={{ "--i": index }}
            >
              <span>{entry.day}</span>
              <span>{entry.label}</span>
            </li>
          ))}
        </ul>
        <p className="visit-note">Appointments only. Monday the shop is dark.</p>
      </div>
    </section>
  );
}
