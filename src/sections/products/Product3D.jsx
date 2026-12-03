import VehicleStage from "../../components/VehicleStage";
import ColourSelector from "../../components/ColourSelector";
import { product } from "../../data/site";

export default function Product3D({ colour, colourId, onColourChange }) {
  return (
    <section className="product-3d section" id="interactive">
      <div className="container">
        <div className="product-3d__head" data-reveal>
          <div>
            <span className="eyebrow">Interactive stage</span>
            <h2>
              Study it <em>up close.</em>
            </h2>
          </div>
          <p>
            Genuine E-Loader catalogue imagery on an interactive stage. Drag to tilt the vehicle, use the arrow
            buttons for stepped views, or reset the stage at any time.
          </p>
        </div>

        <div className="product-3d__layout">
          <div className="product-3d__viewer" data-reveal>
            <VehicleStage
              src={colour.image}
              video={colour.video}
              alt={`MECHNIDO E-Loader in ${colour.name}`}
              mode="stage"
              colourName={colour.name}
              colourDot={colour.accent}
              showHint
              controls
            />
          </div>
          <div className="product-3d__panel" id="colours" data-reveal>
            <ColourSelector value={colourId} onChange={onColourChange} />
            <div className="product-3d__note">
              <span className="mono-label">ABOUT THIS VISUAL</span>
              <p>{product.disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
