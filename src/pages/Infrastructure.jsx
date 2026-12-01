import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import AboutMap from "../sections/about/AboutMap";
import { company } from "../data/site";
import { asset } from "../utils/asset";
import { usePageMeta } from "../hooks/usePageMeta";
import { useModal } from "../context/ModalContext";

export default function Infrastructure() {
  const { openContact } = useModal();

  usePageMeta({
    title: "Infrastructure & Location — MECHNIDO",
    description:
      "Visit MECHNIDO's headquarters and manufacturing infrastructure in Coimbatore, Tamil Nadu. Find address details, map location, and plant capabilities.",
    path: "/infrastructure",
  });

  return (
    <div className="page page--infrastructure">
      <PageHero
        eyebrow="MECHNIDO Facilities"
        title={
          <>
            Our home in
            <br />
            <em>Coimbatore.</em>
          </>
        }
        lede="Anchored in the industrial heart of Tamil Nadu. Our headquarters and production facilities bring together engineering talent, CNC tooling, and vehicle assembly under one roof."
        actions={
          <>
            <Button href={company.mapsUrl} target="_blank" rel="noreferrer" variant="primary" size="lg" icon="mapPin">
              Open in Google Maps
            </Button>
            <Button onClick={openContact} variant="ghost" size="lg" icon="mail">
              Schedule a Facility Visit
            </Button>
          </>
        }
        meta={[
          { label: "HEADQUARTERS", value: "Coimbatore, Tamil Nadu" },
          { label: "ADDRESS", value: "Ganapathy, Coimbatore 641006" },
          { label: "COORDINATES", value: "11.0168° N, 76.9558° E" },
          { label: "OPERATIONS", value: "Engineering & Assembly" },
        ]}
        variant="infrastructure"
      >
        <div className="product-hero-visual" data-reveal>
          <img
            src={asset("images/vehicle/e-loader-scene.webp")}
            alt="MECHNIDO Coimbatore Infrastructure"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>Ranga Layout, Ganapathy</span>
            <span className="mono-label">COIMBATORE HEADQUARTERS</span>
          </div>
        </div>
      </PageHero>

      <section className="section about-story">
        <div className="container">
          <SectionHeading
            eyebrow="Industrial Ecosystem"
            title={
              <>
                Rooted in Coimbatore's <em>industrial heritage.</em>
              </>
            }
            copy="Coimbatore is renowned worldwide for precision engineering, foundry work, and specialized manufacturing. MECHNIDO builds upon this rich legacy."
          />
          <div className="about-story__grid">
            <div className="about-story__main">
              <p className="about-story__lead">
                Our facilities are situated in Ganapathy, Coimbatore — a thriving hub for technological innovation and mechanical manufacturing.
              </p>
              <p>
                From design inception to component machining, quality testing, and final vehicle rollout, our infrastructure is optimized for precision and efficiency. We collaborate closely with local supply chains and skilled artisans to ensure every MECHNIDO product meets the highest standards.
              </p>
            </div>
            <div className="about-story__aside">
              <span className="mono-label">CONTACT & VISIT</span>
              <div>
                <span>Address</span>
                <strong>{company.address}</strong>
              </div>
              <div>
                <span>Phone</span>
                <strong>{company.phone}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{company.email}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AboutMap />
    </div>
  );
}
