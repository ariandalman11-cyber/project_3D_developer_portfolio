import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Loader from "./components/Loader.jsx";
import Cursor from "./components/Cursor.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Story from "./components/Story.jsx";
import Services from "./components/Services.jsx";
import Gallery from "./components/Gallery.jsx";
import Team from "./components/Team.jsx";
import Visit from "./components/Visit.jsx";
import Booking from "./components/Booking.jsx";
import Footer from "./components/Footer.jsx";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion.js";

export default function App() {
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(reduced);
  const [selectedService, setSelectedService] = useState("");
  const lenisRef = useRef(null);

  const onLoaderDone = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.body.classList.toggle("is-loading", !ready);
    return () => document.body.classList.remove("is-loading");
  }, [ready]);

  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      touchMultiplier: 1.1,
    });
    lenisRef.current = lenis;
    let frame = 0;
    const raf = (time) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (reduced) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [reduced, ready]);

  const onNavigate = useCallback(
    (hash) => {
      const target = document.querySelector(hash);
      if (!target) return;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -12, duration: 1.15 });
      } else {
        target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      }
    },
    [reduced]
  );

  const onBook = useCallback(
    (serviceId) => {
      setSelectedService(serviceId);
      onNavigate("#book");
    },
    [onNavigate]
  );

  return (
    <>
      <a className="skip" href="#story">
        Skip to the shop
      </a>
      <Loader reduced={reduced} onDone={onLoaderDone} />
      <Cursor reduced={reduced} />
      <div className="grain" aria-hidden="true" />
      <Nav ready={ready} onNavigate={onNavigate} />
      <main>
        <Hero ready={ready} reduced={reduced} onNavigate={onNavigate} />
        <Marquee reduced={reduced} />
        <Story />
        <Services onBook={onBook} />
        <Gallery />
        <Team />
        <Visit />
        <Booking key={selectedService || "default"} selectedService={selectedService} reduced={reduced} />
      </main>
      <Footer onNavigate={onNavigate} />
    </>
  );
}
