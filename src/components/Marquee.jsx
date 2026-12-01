export default function Marquee({ items, speed = 34, className = "" }) {
  const content = (
    <>
      {items.map((item) => (
        <span key={item} className="marquee__item">
          {item}
          <span className="marquee__dot" aria-hidden="true" />
        </span>
      ))}
    </>
  );

  return (
    <div className={`marquee ${className}`.trim()} aria-hidden="true">
      <div className="marquee__track" style={{ animationDuration: `${speed}s` }}>
        <div className="marquee__group">{content}</div>
        <div className="marquee__group">{content}</div>
      </div>
    </div>
  );
}
