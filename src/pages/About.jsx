import PageHero from "../components/PageHero";
import Button from "../components/Button";
import AboutStory from "../sections/about/AboutStory";
import AboutServices from "../sections/about/AboutServices";
import AboutVision from "../sections/about/AboutVision";
import AboutCapabilities from "../sections/about/AboutCapabilities";
import AboutRecognition from "../sections/about/AboutRecognition";
import AboutGallery from "../sections/about/AboutGallery";
import AboutMap from "../sections/about/AboutMap";
import { company } from "../data/site";
import { asset } from "../utils/asset";
import { usePageMeta } from "../hooks/usePageMeta";

export default function About() {
  usePageMeta({
    title: "About MECHNIDO",
    description:
      "Established in Coimbatore in 2018, MECHNIDO works across electric mobility, precision manufacturing and learning. Read the verified company story, vision, capabilities and location.",
    path: "/about",
  });

  return (
    <div className="page page--about">
      <PageHero
        eyebrow="The MECHNIDO story"
        title={
          <>
            Built in Coimbatore.
            <br />
            Looking <em>forward.</em>
          </>
        }
        lede="An electric mobility and precision engineering enterprise with a practical home, a young team and a long view of what movement can become."
        actions={
          <>
            <Button href="#manufacturing" variant="primary" size="lg">
              Explore our capabilities
            </Button>
            <Button href={`mailto:${company.email}`} variant="ghost" size="lg" icon="mail">
              Talk to the team
            </Button>
          </>
        }
        meta={[
          { label: "ESTABLISHED", value: "2018" },
          { label: "HEADQUARTERS", value: "Coimbatore, IN" },
          { label: "CERTIFICATION", value: "ISO 9001:2015*" },
          { label: "FOCUS", value: "Mobility · Manufacturing · Learning" },
        ]}
        variant="about"
      >
        <div className="about-hero-visual" data-reveal>
          <div className="about-hero-visual__ring about-hero-visual__ring--one" aria-hidden="true" />
          <div className="about-hero-visual__ring about-hero-visual__ring--two" aria-hidden="true" />
          <img
            className="about-hero-visual__vehicle"
            src={asset("images/vehicle/e-loader-scene.webp")}
            alt=""
            aria-hidden="true"
          />
        </div>
      </PageHero>
      <AboutStory />
      <AboutServices />
      <AboutVision />
      <AboutCapabilities />
      <AboutRecognition />
      <AboutGallery />
      <AboutMap />
    </div>
  );
}
