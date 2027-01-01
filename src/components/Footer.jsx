import { shop } from "../data.js";

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div>
        <p className="footer-mark">{shop.name}</p>
        <p>
          {shop.address}
          <br />
          {shop.neighborhood}, {shop.city}
        </p>
      </div>
      <div className="footer-links">
        <a
          href="#services"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("#services");
          }}
        >
          Services
        </a>
        <a
          href="#book"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("#book");
          }}
        >
          Book
        </a>
        <a href={`tel:${shop.phone.replace(/[^\d]/g, "")}`}>{shop.phone}</a>
      </div>
      <p className="footer-fine">
        A fictional shop made as a website showcase. Photographs via Unsplash.
      </p>
    </footer>
  );
}
