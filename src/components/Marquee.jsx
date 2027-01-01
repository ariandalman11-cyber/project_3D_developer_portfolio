const items = [
  "House Cut",
  "Skin Fade",
  "Beard Architecture",
  "Hot Towel Shave",
  "The Fenn & Cole",
  "Young Guest",
  "Grey Blend",
];

export default function Marquee({ reduced }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${reduced ? "is-still" : ""}`} aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
