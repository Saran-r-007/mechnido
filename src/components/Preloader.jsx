import { useEffect, useState } from "react";
import Logo from "./Logo";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export default function Preloader() {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(0);
  const [closing, setClosing] = useState(false);
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return true;
    return sessionStorage.getItem("mechnido-intro-seen") === "1";
  });

  useEffect(() => {
    if (done || reduced) {
      setDone(true);
      document.documentElement.classList.add("intro-complete");
      window.dispatchEvent(new Event("mechnido:intro-complete"));
      return undefined;
    }

    document.documentElement.classList.remove("intro-complete");
    const start = performance.now();
    const duration = 1500;
    let frame;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * 100));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        window.setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("mechnido-intro-seen", "1");
          document.documentElement.classList.add("intro-complete");
          window.dispatchEvent(new Event("mechnido:intro-complete"));
        }, 520);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [done, reduced]);

  if (done) return null;

  return (
    <div className={`preloader ${closing ? "is-closing" : ""}`.trim()} aria-hidden="true">
      <div className="preloader__top">
        <span>MECHNIDO / MOBILITY SYSTEMS</span>
        <span>COIMBATORE · IN</span>
      </div>
      <div className="preloader__center">
        <Logo variant="light" className="preloader__logo" />
        <p>Shaping the future of mobility.</p>
      </div>
      <div className="preloader__bottom">
        <div className="preloader__track">
          <span style={{ transform: `scaleX(${count / 100})` }} />
        </div>
        <div className="preloader__count">{String(count).padStart(3, "0")}</div>
      </div>
    </div>
  );
}
