import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import { product } from "../data/site";
import { asset } from "../utils/asset";
import { usePageMeta } from "../hooks/usePageMeta";
import { useModal } from "../context/ModalContext";

export default function Technology() {
  const { openBooking, openContact } = useModal();

  usePageMeta({
    title: "Technology & Innovation — MECHNIDO",
    description:
      "Explore MECHNIDO's technology and innovation: electric mobility architecture, LFP battery systems, BLDC motors, robust suspension, and sustainable design.",
    path: "/technology",
  });

  return (
    <div className="page page--technology">
      <PageHero
        eyebrow="MECHNIDO Innovation"
        title={
          <>
            Electric architecture,
            <br />
            engineered for the <em>workday.</em>
          </>
        }
        lede="Quiet torque, zero-emission last-mile mobility, and precise mechanical engineering. Explore how MECHNIDO is shaping the future of utility vehicles."
        actions={
          <>
            <Button onClick={() => openBooking("MECHNIDO E-Loader")} variant="primary" size="lg">
              Experience the E-Loader
            </Button>
            <Button onClick={openContact} variant="ghost" size="lg" icon="mail">
              Enquire About Tech specs
            </Button>
          </>
        }
        meta={[
          { label: "MOTOR", value: "BLDC 1.5 kW (60V)" },
          { label: "BATTERY", value: "LFP 60V, 100 Ah" },
          { label: "DRIVE", value: "Pure Electric" },
          { label: "FOCUS", value: "Sustainable Utility" },
        ]}
        variant="technology"
      >
        <div className="product-hero-visual" data-reveal>
          <img
            src={asset("images/vehicle/cap-technology.webp")}
            alt="MECHNIDO Technology & Innovation"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>Electric Powertrain</span>
            <span className="mono-label">TECHNOLOGY & INNOVATION</span>
          </div>
        </div>
      </PageHero>

      <section className="section about-story">
        <div className="container">
          <SectionHeading
            eyebrow="Core Pillars"
            title={
              <>
                Engineered for <em>endurance.</em>
              </>
            }
            copy="The MECHNIDO E-Loader combines reliable electric propulsion with heavy-duty cargo utility."
          />
          <div className="about-story__grid">
            <div className="about-story__main">
              <p className="about-story__lead">
                Built around the real-world demands of city logistics, campus utility, and industrial material handling.
              </p>
              <p>
                Our electric architecture is designed to deliver consistent torque, quiet operation, and minimal maintenance overhead. By utilizing advanced LFP (Lithium Iron Phosphate) battery chemistry and robust BLDC motors, we ensure reliable daily operations for business fleets and independent operators.
              </p>
              <p>
                Every component — from the reinforced suspension and reliable braking system to the sturdy cargo bed options (3×4 ft and 4×5 ft) — is crafted to withstand demanding everyday workloads.
              </p>
            </div>
            <div className="about-story__aside">
              <span className="mono-label">TECHNOLOGY SPECS</span>
              <div>
                <span>Powertrain</span>
                <strong>BLDC Motor — 1.5 kW (60 V)</strong>
              </div>
              <div>
                <span>Energy Storage</span>
                <strong>LFP Battery — 60 V, 100 Ah</strong>
              </div>
              <div>
                <span>Range</span>
                <strong>80 – 120 km per charge*</strong>
              </div>
              <div>
                <span>Payload Capacity</span>
                <strong>1,500 kg (1.5 Ton)*</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-vision">
        <div className="container">
          <SectionHeading
            eyebrow="Design Themes"
            title={
              <>
                Thoughtful innovation in <em>motion.</em>
              </>
            }
            copy="Four guiding principles shaping every MECHNIDO product."
          />
          <div className="about-vision__grid">
            {product.designThemes.map((theme, idx) => (
              <div key={theme.title} className={`vision-card ${idx % 2 === 1 ? "vision-card--accent" : ""}`}>
                <span className="mono-label">{theme.kicker}</span>
                <h3>{theme.title}</h3>
                <p>{theme.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
