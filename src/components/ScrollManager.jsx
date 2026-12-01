import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection, scrollToTop, getScrollOffset } from "../utils/smoothScroll";

export default function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (!location.hash) {
      let cancelled = false;
      let userMoved = false;
      const stopSettling = () => {
        userMoved = true;
      };

      const settle = () => {
        if (!cancelled && !userMoved) scrollToTop();
      };

      window.addEventListener("wheel", stopSettling, { passive: true, once: true });
      window.addEventListener("touchstart", stopSettling, { passive: true, once: true });
      window.addEventListener("keydown", stopSettling, { once: true });
      window.addEventListener("pointerdown", stopSettling, { once: true });

      settle();
      const startFrame = window.requestAnimationFrame(settle);
      const timers = [260].map((delay) => window.setTimeout(settle, delay));

      return () => {
        cancelled = true;
        window.cancelAnimationFrame(startFrame);
        timers.forEach((timer) => window.clearTimeout(timer));
        window.removeEventListener("wheel", stopSettling);
        window.removeEventListener("touchstart", stopSettling);
        window.removeEventListener("keydown", stopSettling);
        window.removeEventListener("pointerdown", stopSettling);
      };
    }

    const id = decodeURIComponent(location.hash.replace("#", ""));
    let cancelled = false;
    let attempts = 0;
    const timers = [];
    let startFrame = 0;
    let startTimer = 0;

    const isUserControlling = () => cancelled;

    const settle = () => {
      if (isUserControlling()) return;
      const element = document.getElementById(id);
      if (!element) return;
      const delta = element.getBoundingClientRect().top - getScrollOffset();
      if (Math.abs(delta) > 8) {
        scrollToSection(id, { instant: true });
      }
    };

    const run = () => {
      if (cancelled) return;
      const element = document.getElementById(id);

      if (!element) {
        if (attempts < 30) {
          attempts += 1;
          startTimer = window.setTimeout(run, 100);
        }
        return;
      }

      let userMoved = false;
      const stopSettling = () => {
        userMoved = true;
      };
      window.addEventListener("wheel", stopSettling, { passive: true, once: true });
      window.addEventListener("touchstart", stopSettling, { passive: true, once: true });
      window.addEventListener("keydown", stopSettling, { once: true });
      window.addEventListener("pointerdown", stopSettling, { once: true });

      scrollToSection(id);

      [700, 1400, 2200].forEach((delay) => {
        timers.push(
          window.setTimeout(() => {
            if (!cancelled && !userMoved) settle();
          }, delay)
        );
      });

      document.querySelectorAll("img").forEach((image) => {
        if (!image.complete) {
          image.addEventListener(
            "load",
            () => {
              if (!userMoved) settle();
            },
            { once: true }
          );
        }
      });
    };

    startFrame = window.requestAnimationFrame(() => {
      startTimer = window.setTimeout(run, 60);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(startTimer);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [location.pathname, location.hash]);

  return null;
}
