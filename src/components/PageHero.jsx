export default function PageHero({
  eyebrow,
  title,
  lede,
  meta = [],
  children,
  variant = "default",
  actions = null,
}) {
  return (
    <section className={`page-hero page-hero--${variant}`.trim()}>
      <div className="page-hero__atmosphere" aria-hidden="true">
        <div className="page-hero__glow" />
        <div className="page-hero__grid-lines" />
        <div className="page-hero__arc" />
      </div>
      <div className="container page-hero__inner">
        <div className="page-hero__meta">
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <div className="page-hero__grid">
          <div className="page-hero__copy">
            <h1>{title}</h1>
            {lede ? <p className="page-hero__lede">{lede}</p> : null}
            {actions ? <div className="page-hero__actions">{actions}</div> : null}
          </div>
          {children ? <div className="page-hero__visual">{children}</div> : null}
        </div>
        {meta.length ? (
          <div className="page-hero__meta-row" data-reveal>
            {meta.map((item) => (
              <div key={item.label}>
                <span className="mono-label">{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
