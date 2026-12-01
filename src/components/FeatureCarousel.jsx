import { useState } from "react";
import Icon from "./Icon";

export default function FeatureCarousel({ items }) {
  const [index, setIndex] = useState(0);
  const item = items[index];

  const go = (direction) => {
    setIndex((current) => (current + direction + items.length) % items.length);
  };

  return (
    <div className="feature-carousel">
      <div className="feature-carousel__top">
        <span className="mono-label">DESIGN INTENT</span>
        <div className="feature-carousel__nav">
          <button type="button" className="round-button" onClick={() => go(-1)} aria-label="Previous design theme">
            <Icon name="arrowRight" size={17} className="rotate-180" />
          </button>
          <button type="button" className="round-button" onClick={() => go(1)} aria-label="Next design theme">
            <Icon name="arrowRight" size={17} />
          </button>
        </div>
      </div>
      <div className="feature-carousel__stage" key={item.title}>
        <span className="feature-carousel__kicker">{item.kicker}</span>
        <h3>{item.title}</h3>
        <p>{item.copy}</p>
      </div>
      <div className="feature-carousel__dots" role="tablist" aria-label="Design themes">
        {items.map((entry, dotIndex) => (
          <button
            type="button"
            key={entry.title}
            className={dotIndex === index ? "is-active" : ""}
            onClick={() => setIndex(dotIndex)}
            aria-label={entry.title}
            aria-selected={dotIndex === index}
            role="tab"
          />
        ))}
      </div>
      <p className="feature-carousel__disclaimer">
        Design intent only. Final vehicle features, dimensions and technical specifications require confirmation
        from Mechnido.
      </p>
    </div>
  );
}
