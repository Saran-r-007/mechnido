import SectionHeading from "../../components/SectionHeading";
import { asset } from "../../utils/asset";

export default function ProductReferences() {
  return (
    <section className="product-references section" id="references">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Reference"
          tone="light"
          title={
            <>
              3D Modeling & <em>Component Reference.</em>
            </>
          }
          copy="Accurate 3D modeling and component references for the MECHNIDO E-Loader, ensuring design fidelity and specification accuracy across all intra-logistics and industrial applications."
          className="product-references__heading"
        />

        <div className="product-references__grid">
          <div className="reference-item reference-item--main" data-reveal>
            <div className="reference-item__image">
              <img
                src={asset("images/vehicle/e-loader-hero.webp")}
                alt="MECHNIDO E-Loader Main Reference and Highlights - Signature Edition Teal & Yellow"
                loading="lazy"
              />
            </div>
            <div className="reference-item__meta">
              <span className="mono-label">REFERENCE</span>
              <h4>Signature Edition - Teal & Yellow Branding</h4>
            </div>
          </div>

          <div className="reference-item" data-reveal>
            <div className="reference-item__image">
              <img
                src={asset("images/vehicle/e-loader-scene.webp")}
                alt="MECHNIDO E-Loader 3D Modeling Orthographic Views and Component Details"
                loading="lazy"
              />
            </div>
            <div className="reference-item__meta">
              <span className="mono-label">REFERENCE</span>
              <h4>Orthographic & Component References</h4>
            </div>
          </div>

          <div className="reference-item" data-reveal>
            <div className="reference-item__image">
              <img
                src={asset("images/vehicle/e-loader-studio.webp")}
                alt="MECHNIDO E-Loader Perspective Studies and Multiple Viewpoints"
                loading="lazy"
              />
            </div>
            <div className="reference-item__meta">
              <span className="mono-label">REFERENCE</span>
              <h4>Angle Studies & Viewpoint Variations</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
