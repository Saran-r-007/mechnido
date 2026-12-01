import { useState } from "react";
import SectionHeading from "../../components/SectionHeading";
import Lightbox from "../../components/Lightbox";
import { asset } from "../../utils/asset";

const technicalSheets = [
  {
    id: "tech-lighting",
    title: "Lighting System & Illumination Housing",
    category: "Catalogue Sheet 01",
    src: "images/extracted/p2_0_x5.png",
    aspect: "wide",
    caption: "Official MECHNIDO E-Loader lighting system: front headlights, amber turn indicators, and rear tail light assembly.",
  },
  {
    id: "tech-angles",
    title: "360° Angle Views (0° to 315°)",
    category: "Catalogue Sheet 02",
    src: "images/extracted/p3_0_x7.png",
    aspect: "wide",
    caption: "Complete 360-degree multi-angle perspective studies of the MECHNIDO E-Loader cargo platform.",
  },
  {
    id: "tech-suspension",
    title: "Suspension, Tires & Drum Brake Assembly",
    category: "Catalogue Sheet 03",
    src: "images/extracted/p4_0_x9.png",
    aspect: "wide",
    caption: "Front fork suspension assembly, tire rotation profiles, and exploded drum brake unit.",
  },
  {
    id: "tech-overview",
    title: "E-Loader Architecture & Scene Study",
    category: "Catalogue Sheet 04",
    src: "images/extracted/p5_0_x11.png",
    aspect: "wide",
    caption: "Comprehensive spatial and operational study of the MECHNIDO E-Loader electric cargo platform.",
  },
];

export default function TechnicalCatalogue() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section className="technical-catalogue section" id="technical-catalogue">
      <div className="container">
        <SectionHeading
          eyebrow="Official Catalogue Sheets"
          tone="light"
          title={
            <>
              Complete Technical <em>& Visual Archive.</em>
            </>
          }
          copy="Mandatory official engineering sheets, lighting schematics, multi-angle 360° views, and mechanical assemblies from the MECHNIDO E-Loader catalogue."
          className="technical-catalogue__heading"
        />

        <div className="technical-catalogue__grid">
          {technicalSheets.map((item, idx) => (
            <div
              key={item.id}
              className="tech-sheet-card"
              data-reveal
              onClick={() => setLightboxIndex(idx)}
              style={{ cursor: "pointer" }}
            >
              <div className="tech-sheet-card__image">
                <img src={asset(item.src)} alt={item.title} loading="lazy" />
                <div className="tech-sheet-card__overlay">
                  <span className="mono-label">CLICK TO ZOOM / INSPECT</span>
                </div>
              </div>
              <div className="tech-sheet-card__meta">
                <span className="mono-label">{item.category}</span>
                <h4>{item.title}</h4>
                <p>{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Lightbox
        items={technicalSheets}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
