import { useRef } from "react";
import { gallery } from "../data.js";

export default function Gallery() {
  const scroller = useRef(null);
  const drag = useRef({ active: false, startX: 0, left: 0 });

  const onPointerDown = (event) => {
    const node = scroller.current;
    drag.current = { active: true, startX: event.clientX, left: node.scrollLeft };
    node.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!drag.current.active) return;
    const delta = event.clientX - drag.current.startX;
    scroller.current.scrollLeft = drag.current.left - delta;
  };

  const endDrag = () => {
    drag.current.active = false;
  };

  return (
    <section className="gallery" aria-label="Inside the shop">
      <div className="section-head gallery-head">
        <p className="eyebrow reveal">Inside</p>
        <h2 className="reveal">Light, brick, and the hour in the chair.</h2>
      </div>
      <div
        className="gallery-track"
        ref={scroller}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {gallery.map((item) => (
          <figure key={item.src} className="gallery-card reveal">
            <div className="gallery-frame">
              <img data-parallax="28" src={item.src} alt={item.alt} draggable="false" />
            </div>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
