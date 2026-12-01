import { useState } from "react";
import Icon from "./Icon";
import Lightbox from "./Lightbox";
import { galleryItems } from "../data/site";
import { asset } from "../utils/asset";

export default function GalleryGrid({ items = galleryItems, className = "" }) {
  const [index, setIndex] = useState(null);

  return (
    <>
      <div className={`gallery-grid ${className}`.trim()}>
        {items.map((item, itemIndex) => (
          <button
            type="button"
            className={`gallery-card gallery-card--${item.aspect || "wide"}`}
            key={item.id}
            onClick={() => setIndex(itemIndex)}
            aria-label={`Open ${item.title} in the image viewer`}
          >
            <img src={asset(item.src)} alt={item.title} loading="lazy" />
            <span className="gallery-card__veil" />
            <span className="gallery-card__meta">
              <span className="mono-label">{item.category}</span>
              <strong>{item.title}</strong>
            </span>
            <span className="gallery-card__icon">
              <Icon name="expand" size={17} />
            </span>
          </button>
        ))}
      </div>
      <Lightbox
        items={items}
        index={index}
        onClose={() => setIndex(null)}
        onNavigate={(next) => setIndex(next)}
      />
    </>
  );
}
