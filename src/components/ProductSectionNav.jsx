import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getScrollOffset, scrollToSection } from "../utils/smoothScroll";

export default function ProductSectionNav({ items }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const trackRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const sections = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return undefined;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const offset = getScrollOffset() + 48;
      let current = sections[0].id;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top - offset <= 0) current = section.id;
      });
      setActiveId((previous) => (previous === current ? previous : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const update = () => {
      const active = track.querySelector('[data-active="true"]');
      if (!active) return;
      setIndicator({ left: active.offsetLeft, width: active.offsetWidth, ready: true });
      if (track.scrollWidth > track.clientWidth) {
        const target = active.offsetLeft - track.clientWidth / 2 + active.offsetWidth / 2;
        track.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
      }
    };

    update();
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update).catch(() => {});
    const timer = window.setTimeout(update, 260);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", update);
    };
  }, [activeId]);

  const handleClick = (event, id) => {
    event.preventDefault();
    setActiveId(id);
    if (location.hash === `#${id}`) {
      scrollToSection(id);
      return;
    }
    navigate({ hash: `#${id}` });
  };

  return (
    <div className="product-nav">
      <div className="product-nav__inner">
        <span className="product-nav__label">
          <span className="product-nav__dot" aria-hidden="true" />
          E-Loader / Contents
        </span>

        <nav className="product-nav__track" ref={trackRef} aria-label="E-Loader sections">
          <span
            className={`product-nav__indicator ${indicator.ready ? "is-ready" : ""}`.trim()}
            style={{ left: `${indicator.left}px`, width: `${indicator.width}px` }}
            aria-hidden="true"
          />
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`product-nav__link ${activeId === item.id ? "is-active" : ""}`.trim()}
              data-active={activeId === item.id}
              aria-current={activeId === item.id ? "true" : undefined}
              onClick={(event) => handleClick(event, item.id)}
            >
              <span className="product-nav__text">{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
