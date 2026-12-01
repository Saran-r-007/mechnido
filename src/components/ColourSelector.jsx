import { colourOptions, product } from "../data/site";

export default function ColourSelector({ value, onChange, compact = false }) {
  const selected = colourOptions.find((colour) => colour.id === value) || colourOptions[0];

  return (
    <div className={`colour-selector ${compact ? "colour-selector--compact" : ""}`.trim()}>
      <div className="colour-selector__header">
        <div>
          <span className="eyebrow">Colour direction</span>
          <h3>{selected.name}</h3>
        </div>
      </div>

      <div className="colour-selector__swatches" role="group" aria-label="E-Loader colour variants">
        {colourOptions.map((colour) => (
          <button
            type="button"
            key={colour.id}
            className={`colour-swatch ${value === colour.id ? "is-active" : ""}`.trim()}
            onClick={() => onChange(colour.id)}
            aria-pressed={value === colour.id}
            aria-label={colour.name}
          >
            <span className="colour-swatch__chips">
              <span style={{ background: colour.body }} />
              <span style={{ background: colour.accent }} />
            </span>
            <span className="colour-swatch__name">{colour.name}</span>
          </button>
        ))}
      </div>

      <p className="colour-selector__note">
        {selected.note} {product.coloursNote}
      </p>
    </div>
  );
}
