import { shop } from "../data.js";

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="story-media reveal">
        <img
          data-parallax="42"
          src="/images/room.jpg"
          alt="The Fenn & Cole floor, three chairs against brick"
        />
      </div>
      <div className="story-copy">
        <p className="eyebrow reveal">The shop</p>
        <h2 className="reveal">A small room, kept on purpose.</h2>
        <p className="reveal">
          Alden Fenn and Priya Cole opened {shop.name} in {shop.established}, two blocks
          south of the Ukrainian Village gate. Three chairs. One sink. A door that stays
          closed to walk-ins so the hour in the chair belongs to the person sitting in it.
        </p>
        <p className="reveal">
          The work is classical: a cut that grows out cleanly, a fade with a true blend,
          a beard that follows the jaw, a shave that takes its time. Coffee is poured.
          Conversation is optional.
        </p>
        <dl className="story-stats reveal">
          <div>
            <dt>Chairs</dt>
            <dd>03</dd>
          </div>
          <div>
            <dt>Since</dt>
            <dd>2017</dd>
          </div>
          <div>
            <dt>Neighborhood</dt>
            <dd>UV</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
