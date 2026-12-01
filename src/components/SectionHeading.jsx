export default function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  tone = "dark",
  className = "",
  as: Heading = "h2",
}) {
  return (
    <header className={`section-heading section-heading--${align} section-heading--${tone} ${className}`.trim()}>
      <div className="section-heading__meta" data-reveal>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      </div>
      {title ? (
        <Heading className="section-heading__title" data-reveal>
          {title}
        </Heading>
      ) : null}
      {copy ? (
        <p className="section-heading__copy" data-reveal>
          {copy}
        </p>
      ) : null}
    </header>
  );
}
