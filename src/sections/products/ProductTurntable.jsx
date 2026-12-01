import VehicleStage from "../../components/VehicleStage";
import Icon from "../../components/Icon";

export default function ProductTurntable() {
  return (
    <section className="product-turntable section" id="turntable">
      <div className="container">
        <div className="product-turntable__head" data-reveal>
          <div>
            <span className="eyebrow">Studio view</span>
            <h2>
              In the <em>studio.</em>
            </h2>
          </div>
          <div className="product-turntable__meta">
            <span className="mono-label">CINEMATIC CATALOGUE STUDIO</span>
            <span className="mono-label">DRAG TO TILT · RELEASE TO RESET</span>
          </div>
        </div>

        <div className="product-turntable__stage" data-reveal>
          <VehicleStage
            src="images/vehicle/e-loader-scene.webp"
            alt="MECHNIDO E-Loader studio view"
            mode="studio"
            controls
            showHint
          />
          <div className="product-turntable__side">
            <p>
              A slow cinematic float, a sweeping light and a stage you can tilt by hand — a careful presentation
              of the genuine E-Loader catalogue imagery.
            </p>
            <a href="#interactive" className="text-link">
              Open the interactive stage
              <Icon name="arrowUpRight" size={16} />
            </a>
            <p className="product-turntable__note">
              A genuine 360° capture of the production E-Loader is still pending from MECHNIDO. An approved image
              sequence or GLB model can replace this view without changing the section.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
