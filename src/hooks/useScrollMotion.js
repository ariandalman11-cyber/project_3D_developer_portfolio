import { useEffect } from "react";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function useScrollMotion(reduced, ready) {
  useEffect(() => {
    if (reduced || !ready) return undefined;

    const mobile = window.matchMedia("(max-width: 720px)").matches;
    let frame = 0;

    const paint = () => {
      frame = 0;
      const view = window.innerHeight || 1;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - view);
      const progress = clamp(window.scrollY / maxScroll, 0, 1);
      document.documentElement.style.setProperty("--page-progress", progress.toFixed(4));

      document.querySelectorAll("[data-parallax]").forEach((node) => {
        const rect = node.getBoundingClientRect();
        const depth = Number(node.dataset.parallax) || 16;
        const travel = mobile ? depth * 0.45 : depth;
        const mid = rect.top + rect.height / 2;
        const offset = clamp((view / 2 - mid) / view, -1, 1);
        node.style.setProperty("--shift", `${(offset * travel).toFixed(2)}px`);
      });
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.style.removeProperty("--page-progress");
    };
  }, [reduced, ready]);
}
