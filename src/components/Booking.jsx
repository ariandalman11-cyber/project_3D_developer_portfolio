import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  barbers,
  formatDisplayDate,
  formatDisplayTime,
  services,
  shop,
  slotsForDate,
  todayInputValue,
} from "../data.js";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  service: services[0].id,
  barber: "any",
  date: "",
  time: "",
  notes: "",
};

function makeReference() {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `FC-${n}`;
}

export default function Booking({ selectedService, reduced }) {
  const [form, setForm] = useState({ ...emptyForm, service: selectedService || emptyForm.service });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  const slots = useMemo(() => slotsForDate(form.date), [form.date]);
  const selected = services.find((service) => service.id === form.service) ?? services[0];
  const barber = barbers.find((person) => person.id === form.barber);

  const update = (field, value) => {
    setForm((current) => {
      const next = { ...current, [field]: value };
      if (field === "date") next.time = "";
      return next;
    });
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please add a name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Please add a valid email.";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Please add a phone number.";
    if (!form.date) next.date = "Choose a date.";
    if (form.date && slots.length === 0) next.date = "The shop is closed that day.";
    if (!form.time) next.time = "Choose a time.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const record = {
      ...form,
      reference: makeReference(),
      serviceName: selected.name,
      price: selected.price,
      duration: selected.duration,
      barberName: barber ? barber.name : "First available",
    };

    const existing = JSON.parse(localStorage.getItem("fenn-cole-bookings") || "[]");
    localStorage.setItem("fenn-cole-bookings", JSON.stringify([record, ...existing].slice(0, 12)));
    setConfirmation(record);
  };

  const reset = () => {
    setConfirmation(null);
    setForm({ ...emptyForm, service: selectedService || emptyForm.service });
    setErrors({});
  };

  const ease = [0.22, 1, 0.36, 1];
  const motionProps = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 28, clipPath: "inset(12% 0 0 0)" },
        animate: { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" },
        exit: { opacity: 0, y: -16, clipPath: "inset(0 0 18% 0)" },
        transition: { duration: 0.62, ease },
      };
  const rowMotion = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
      };

  return (
    <section className="booking" id="book">
      <div className="booking-copy">
        <p className="eyebrow reveal">Reservations</p>
        <h2 className="reveal">Hold a chair.</h2>
        <p className="reveal">
          Choose the work, the day, and a barber if you have a preference. This form
          confirms on the page and keeps the request in this browser. Nothing is charged,
          and no outside calendar is contacted.
        </p>
        <ul className="booking-points reveal">
          <li>Arrive five minutes early.</li>
          <li>Please cancel at least four hours ahead.</li>
          <li>{shop.phone}</li>
        </ul>
      </div>

      <div className="booking-panel reveal">
        <AnimatePresence mode="wait">
          {confirmation ? (
            <motion.div key="confirm" className="confirm" {...motionProps} role="status">
              <motion.p className="eyebrow" {...rowMotion} transition={{ duration: 0.45, delay: 0.08, ease }}>
                Confirmed
              </motion.p>
              <motion.h3 {...rowMotion} transition={{ duration: 0.55, delay: 0.14, ease }}>
                Your chair is held.
              </motion.h3>
              <motion.p className="confirm-ref" {...rowMotion} transition={{ duration: 0.5, delay: 0.22, ease }}>
                {confirmation.reference}
              </motion.p>
              <dl>
                <motion.div {...rowMotion} transition={{ duration: 0.45, delay: 0.3, ease }}>
                  <dt>Guest</dt>
                  <dd>{confirmation.name}</dd>
                </motion.div>
                <motion.div {...rowMotion} transition={{ duration: 0.45, delay: 0.38, ease }}>
                  <dt>Service</dt>
                  <dd>
                    {confirmation.serviceName} · ${confirmation.price}
                  </dd>
                </motion.div>
                <motion.div {...rowMotion} transition={{ duration: 0.45, delay: 0.46, ease }}>
                  <dt>Barber</dt>
                  <dd>{confirmation.barberName}</dd>
                </motion.div>
                <motion.div {...rowMotion} transition={{ duration: 0.45, delay: 0.54, ease }}>
                  <dt>When</dt>
                  <dd>
                    {formatDisplayDate(confirmation.date)}
                    <br />
                    {formatDisplayTime(confirmation.time)}
                  </dd>
                </motion.div>
              </dl>
              <p className="confirm-note">
                A demo confirmation for {shop.name}. The shop would write to {confirmation.email} if
                this were a live booking.
              </p>
              <button type="button" className="btn btn-brass" onClick={reset}>
                Book another chair
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" className="book-form" onSubmit={onSubmit} {...motionProps} noValidate>
              <label>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                />
                {errors.name && <em>{errors.name}</em>}
              </label>
              <div className="form-row">
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                  />
                  {errors.email && <em>{errors.email}</em>}
                </label>
                <label>
                  Phone
                  <input
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>
              </div>
              <div className="form-row">
                <label>
                  Service
                  <select
                    name="service"
                    value={form.service}
                    onChange={(event) => update("service", event.target.value)}
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} · ${service.price}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Barber
                  <select
                    name="barber"
                    value={form.barber}
                    onChange={(event) => update("barber", event.target.value)}
                  >
                    <option value="any">First available</option>
                    {barbers.map((person) => (
                      <option key={person.id} value={person.id}>
                        {person.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <div className="form-row">
                <label>
                  Date
                  <input
                    name="date"
                    type="date"
                    min={todayInputValue()}
                    value={form.date}
                    onChange={(event) => update("date", event.target.value)}
                  />
                  {errors.date && <em>{errors.date}</em>}
                </label>
                <label>
                  Time
                  <select
                    name="time"
                    value={form.time}
                    onChange={(event) => update("time", event.target.value)}
                    disabled={!form.date || slots.length === 0}
                  >
                    <option value="">{slots.length ? "Select a time" : "No times"}</option>
                    {slots.map((slot) => (
                      <option key={slot} value={slot}>
                        {formatDisplayTime(slot)}
                      </option>
                    ))}
                  </select>
                  {errors.time && <em>{errors.time}</em>}
                </label>
              </div>
              <label>
                Notes
                <textarea
                  name="notes"
                  rows="3"
                  placeholder="A preference, a reference photo, or anything we should know."
                  value={form.notes}
                  onChange={(event) => update("notes", event.target.value)}
                />
              </label>
              <button type="submit" className="btn btn-brass btn-wide">
                Confirm the chair
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
