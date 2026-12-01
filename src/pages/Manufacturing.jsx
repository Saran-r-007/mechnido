import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import { company } from "../data/site";
import { asset } from "../utils/asset";
import { usePageMeta } from "../hooks/usePageMeta";
import { useModal } from "../context/ModalContext";

export default function Manufacturing() {
  const { openBooking, openContact } = useModal();

  usePageMeta({
    title: "Manufacturing & Engineering — MECHNIDO",
    description:
      "Explore MECHNIDO's manufacturing capabilities in Coimbatore, Tamil Nadu: precision components, EV assembly, fabrication, and ISO 9001:2015 quality standards.",
    path: "/manufacturing",
  });

  return (
    <div className="page page--manufacturing">
      <PageHero
        eyebrow="MECHNIDO Production"
        title={
          <>
            Precision engineering,
            <br />
            built for <em>scale.</em>
          </>
        }
        lede="From mould-making tools and precision components to EV assembly lines in Coimbatore, MECHNIDO bridges industrial craftsmanship with forward-looking electric mobility."
        actions={
          <>
            <Button onClick={() => openBooking("MECHNIDO E-Loader")} variant="primary" size="lg">
              Book a Test Ride
            </Button>
            <Button onClick={openContact} variant="ghost" size="lg" icon="mail">
              Enquire for Manufacturing Partnership
            </Button>
          </>
        }
        meta={[
          { label: "LOCATION", value: "Coimbatore, Tamil Nadu" },
          { label: "SPECIALTY", value: "EV Assembly & Precision Tools" },
          { label: "STANDARD", value: "ISO 9001:2015*" },
          { label: "ESTABLISHED", value: "2018" },
        ]}
        variant="manufacturing"
      >
        <div className="product-hero-visual" data-reveal>
          <img
            src={asset("images/vehicle/cap-manufacturing.webp")}
            alt="MECHNIDO Manufacturing facility in Coimbatore"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>Coimbatore Plant</span>
            <span className="mono-label">MANUFACTURING INFRASTRUCTURE</span>
          </div>
        </div>
      </PageHero>

      <section className="section about-story">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title={
              <>
                Crafted with <em>precision.</em>
              </>
            }
            copy="Mechnido's public profile and manufacturing background encompass complete solutions for precision components, industrial tooling, mould-making, and electric vehicle platforms."
          />
          <div className="about-story__grid">
            <div className="about-story__main">
              <p className="about-story__lead">
                An integrated engineering ecosystem anchored in Coimbatore, where rigorous mechanical fabrication meets clean electric powertrain assembly.
              </p>
              <p>
                Every vehicle and component produced under the MECHNIDO brand reflects our founding philosophy: reliability through engineering discipline, transparency in specification, and an uncompromising commitment to quality.
              </p>
              <p>
                Our Coimbatore facility brings together specialized engineers, advanced CNC machinery, testing rigs, and assembly lines designed to handle both custom precision parts and scalable EV production.
              </p>
            </div>
            <div className="about-story__aside">
              <span className="mono-label">FACILITY HIGHLIGHTS</span>
              <div>
                <span>Machining</span>
                <strong>High-tolerance CNC milling & turning</strong>
              </div>
              <div>
                <span>Tooling</span>
                <strong>Special-purpose machine fabrication</strong>
              </div>
              <div>
                <span>Assembly</span>
                <strong>Dedicated EV cargo platform lines</strong>
              </div>
              <div>
                <span>Quality</span>
                <strong>Rigorous multi-stage inspection protocols</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-vision">
        <div className="container">
          <SectionHeading
            eyebrow="Standards"
            title={
              <>
                Quality assurance at <em>every stage.</em>
              </>
            }
            copy="Adhering to rigorous industrial benchmarks to ensure durability on the road and precision in the workshop."
          />
          <div className="about-vision__grid">
            <div className="vision-card">
              <span className="mono-label">PROCESS</span>
              <h3>Material Verification</h3>
              <p>
                All raw metals, chassis tubing, and battery casing materials are rigorously tested for metallurgical integrity before entering the assembly floor.
              </p>
            </div>
            <div className="vision-card vision-card--accent">
              <span className="mono-label">PROCESS</span>
              <h3>Powertrain Testing</h3>
              <p>
                BLDC motors, controllers, and lithium-ion (LFP) battery packs undergo bench testing for thermal efficiency, torque output, and waterproofing standards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
