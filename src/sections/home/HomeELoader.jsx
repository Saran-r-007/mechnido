import { useState } from "react";
import Button from "../../components/Button";
import Icon from "../../components/Icon";
import VehicleStage from "../../components/VehicleStage";
import ColourSelector from "../../components/ColourSelector";
import { colourOptions, product } from "../../data/site";
import { useModal } from "../../context/ModalContext";

export default function HomeELoader() {
  const [colourId, setColourId] = useState(colourOptions[0].id);
  const colour = colourOptions.find((entry) => entry.id === colourId) || colourOptions[0];
  const { openBooking } = useModal();

  return (
    <section className="home-loader section" id="e-loader">
      <div className="home-loader__watermark" aria-hidden="true">
        E-LOADER
      </div>
      <div className="container">
        <div className="home-loader__top">
          <div className="home-loader__heading">
            <span className="eyebrow" data-reveal>
              Featured product
            </span>
            <h2 data-reveal>
              The <em>E-Loader.</em>
            </h2>
            <p data-reveal>{product.intro}</p>
            <div className="home-loader__actions" data-reveal>
              <Button to="/products" variant="primary" size="lg">
                Explore the E-Loader
              </Button>
              <button
                type="button"
                className="btn btn--ghost btn--lg"
                onClick={() => openBooking("MECHNIDO E-Loader")}
              >
                <span className="btn__label">Register interest</span>
                <span className="btn__icon">
                  <Icon name="arrowUpRight" size={17} />
                </span>
              </button>
            </div>
          </div>

          <div className="home-loader__index" data-reveal>
            <span className="mono-label">MODEL</span>
            <strong>E-LOADER</strong>
            <span className="mono-label">STATUS</span>
            <strong>SPECIFICATION PENDING</strong>
            <span className="mono-label">COLOUR VARIANTS</span>
            <strong>05</strong>
          </div>
        </div>

        <div className="home-loader__stage" data-reveal>
          <div className="home-loader__stage-grid" aria-hidden="true" />
          <VehicleStage
            src={colour.image}
            alt={`MECHNIDO E-Loader in ${colour.name}`}
            mode="stage"
            colourName={colour.name}
            colourDot={colour.accent}
            showHint
            controls
            className="home-loader__vehicle"
          />
          <div className="home-loader__caption">
            <span>{colour.name}</span>
            <span className="mono-label">FROM THE MECHNIDO E-LOADER CATALOGUE</span>
          </div>
        </div>

        <div className="home-loader__lower">
          <ColourSelector value={colourId} onChange={setColourId} compact />
          <div className="home-loader__notes" data-reveal>
            <div>
              <span className="mono-label">UTILITY</span>
              <p>A cargo-first electric platform, shaped around the working day.</p>
            </div>
            <div>
              <span className="mono-label">CLARITY</span>
              <p>Final specifications and availability are being confirmed by the MECHNIDO team.</p>
            </div>
            <div>
              <span className="mono-label">CONTACT</span>
              <p>Speak to the team about early interest, fleet use and specification updates.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
