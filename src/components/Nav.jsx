import { useEffect, useState } from "react";
import { navLinks, shop } from "../data.js";

export default function Nav({ ready, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const go = (event, href) => {
    event.preventDefault();
    setOpen(false);
    onNavigate(href);
  };

  return (
    <header className={`nav ${scrolled ? "is-scrolled" : ""} ${ready ? "is-ready" : ""}`}>
      <a className="nav-mark" href="#top" onClick={(event) => go(event, "#top")}>
        <span>{shop.name}</span>
        <small>{shop.neighborhood}</small>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={(event) => go(event, link.href)}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="nav-book" href="#book" onClick={(event) => go(event, "#book")}>
        Reserve a chair
      </a>

      <button
        className={`nav-toggle ${open ? "is-open" : ""}`}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`}>
        {navLinks.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            style={{ transitionDelay: open ? `${140 + index * 80}ms` : "0ms" }}
            onClick={(event) => go(event, link.href)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="mobile-book"
          href="#book"
          style={{ transitionDelay: open ? "460ms" : "0ms" }}
          onClick={(event) => go(event, "#book")}
        >
          Reserve a chair
        </a>
      </div>
    </header>
  );
}
