import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";
import { asset } from "../utils/asset";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";

export default function Lightbox({ items, index, onClose, onNavigate }) {
  const open = index !== null && index !== undefined;
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef(null);
  useLockBodyScroll(open);

  useEffect(() => {
    setZoomed(false);
    if (!open) return undefined;
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate((index + 1) % items.length);
      if (event.key === "ArrowLeft") onNavigate((index - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, index, items.length, onClose, onNavigate]);

  if (!open) return null;
  const item = items[index];

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image viewer`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="lightbox__top">
        <div>
          <span className="mono-label">{item.category}</span>
          <h2>{item.title}</h2>
        </div>
        <div className="lightbox__controls">
          <button
            type="button"
            className="lightbox__button"
            onClick={() => onNavigate((index - 1 + items.length) % items.length)}
            aria-label="Previous image"
          >
            <Icon name="arrowRight" size={19} className="rotate-180" />
          </button>
          <button
            type="button"
            className="lightbox__button"
            onClick={() => onNavigate((index + 1) % items.length)}
            aria-label="Next image"
          >
            <Icon name="arrowRight" size={19} />
          </button>
          <button ref={closeRef} type="button" className="lightbox__button" onClick={onClose} aria-label="Close image viewer">
            <Icon name="close" size={20} />
          </button>
        </div>
      </div>
      <button
        type="button"
        className={`lightbox__stage ${zoomed ? "is-zoomed" : ""}`.trim()}
        onClick={() => setZoomed((value) => !value)}
        aria-label={zoomed ? "Zoom out" : "Zoom in"}
      >
        <img src={asset(item.src)} alt={item.title} />
      </button>
      <div className="lightbox__bottom">
        <p>{item.caption}</p>
        <span className="mono-label">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>
    </div>,
    document.body
  );
}
