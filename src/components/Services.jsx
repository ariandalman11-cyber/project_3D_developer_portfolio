import { useState } from "react";
import { services } from "../data.js";

export default function Services({ onBook }) {
  const [active, setActive] = useState(services[0].id);
  const current = services.find((service) => service.id === active) ?? services[0];

  return (
    <section className="services" id="services">
      <div className="section-head">
        <p className="eyebrow reveal">Services</p>
        <h2 className="reveal">The menu, priced plainly.</h2>
      </div>

      <div className="services-layout">
        <ul className="service-list">
          {services.map((service, index) => (
            <li key={service.id} className="reveal" style={{ transitionDelay: `${index * 40}ms` }}>
              <button
                type="button"
                className={`service-row ${active === service.id ? "is-active" : ""}`}
                onMouseEnter={() => setActive(service.id)}
                onFocus={() => setActive(service.id)}
                onClick={() => onBook(service.id)}
              >
                <span className="service-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="service-name">{service.name}</span>
                <span className="service-duration">{service.duration}</span>
                <span className="service-price">${service.price}</span>
              </button>
              <p className="service-summary">{service.summary}</p>
            </li>
          ))}
        </ul>

        <aside className="service-preview reveal" aria-hidden="true">
          <div className="service-preview-frame">
            <img key={current.image} src={current.image} alt="" />
          </div>
          <div>
            <p key={current.id}>{current.name}</p>
            <span>
              {current.duration} · ${current.price}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
