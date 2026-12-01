import PageHero from "../components/PageHero";
import Button from "../components/Button";
import SectionHeading from "../components/SectionHeading";
import Icon from "../components/Icon";
import { company, mailtoLink } from "../data/site";
import { asset } from "../utils/asset";
import { usePageMeta } from "../hooks/usePageMeta";
import { useModal } from "../context/ModalContext";

export default function Careers() {
  const { openContact } = useModal();

  usePageMeta({
    title: "Careers — MECHNIDO",
    description:
      "Build your career with MECHNIDO in Coimbatore, Tamil Nadu. Explore openings in electric mobility engineering, R&D, manufacturing, and the Seed learning platform.",
    path: "/careers",
  });

  return (
    <div className="page page--careers">
      <PageHero
        eyebrow="MECHNIDO People"
        title={
          <>
            Shape the future
            <br />
            of mobility <em>with us.</em>
          </>
        }
        lede="We are always looking for curious minds, talented engineers, designers, and problem solvers to join our team in Coimbatore, Tamil Nadu."
        actions={
          <>
            <Button href={mailtoLink("Career application — MECHNIDO", "Hello MECHNIDO team,\n\nI am writing to express my interest in joining MECHNIDO.\n\nName:\nRole of interest:\nResume link / Portfolio:\n\nThank you.")} variant="primary" size="lg" icon="mail">
              Send Your Resume
            </Button>
            <Button onClick={openContact} variant="ghost" size="lg">
              Contact HR Team
            </Button>
          </>
        }
        meta={[
          { label: "LOCATION", value: "Coimbatore, IN" },
          { label: "CULTURE", value: "Innovation & Integrity" },
          { label: "ECOSYSTEM", value: "Mobility & Seed Edutech" },
          { label: "STATUS", value: "Open Applications" },
        ]}
        variant="careers"
      >
        <div className="product-hero-visual" data-reveal>
          <img
            src={asset("images/vehicle/e-loader-scene.webp")}
            alt="MECHNIDO Careers"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>Join Our Team</span>
            <span className="mono-label">COIMBATORE · INDIA</span>
          </div>
        </div>
      </PageHero>

      <section className="section about-story">
        <div className="container">
          <SectionHeading
            eyebrow="Culture & Growth"
            title={
              <>
                A culture built on <em>collaboration.</em>
              </>
            }
            copy="At MECHNIDO, we believe in fostering a diverse, inclusive, and challenging environment where talented individuals can do their best work."
          />
          <div className="about-story__grid">
            <div className="about-story__main">
              <p className="about-story__lead">
                Whether you are an experienced mechanical engineer, an expert in embedded EV systems, or passionate about industrial design and education.
              </p>
              <p>
                Through Seed, our educational and technical training ecosystem, we actively mentor young learners and interns, bridging academic theory with hands-on industrial practice in Coimbatore.
              </p>
              <p>
                If you share our passion for clean mobility, precision engineering, and making a lasting impact, we would love to hear from you.
              </p>
            </div>
            <div className="about-story__aside">
              <span className="mono-label">OPEN INITIATIVES</span>
              <div>
                <span>Engineering & R&D</span>
                <strong>EV Powertrain & Chassis Design</strong>
              </div>
              <div>
                <span>Manufacturing</span>
                <strong>CNC Machining & Quality Assurance</strong>
              </div>
              <div>
                <span>Seed Edutech</span>
                <strong>Technical Mentorship & Student Programs</strong>
              </div>
              <div>
                <span>Open Application</span>
                <strong>Send resume to {company.email}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
