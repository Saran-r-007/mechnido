import PageHero from "../components/PageHero";
import Button from "../components/Button";
import GalleryGrid from "../components/GalleryGrid";
import TechnicalCatalogue from "../sections/products/TechnicalCatalogue";
import SectionHeading from "../components/SectionHeading";
import VideoGallery from "../components/VideoGallery";
import { usePageMeta } from "../hooks/usePageMeta";
import { useModal } from "../context/ModalContext";
import { asset } from "../utils/asset";

export default function GalleryPage() {
  const { openBooking, openContact } = useModal();

  usePageMeta({
    title: "Visual Gallery — MECHNIDO",
    description:
      "Explore the official visual gallery of MECHNIDO: genuine E-Loader photographs, exterior angles, macro details, lighting, cargo beds, and cinematic videos.",
    path: "/gallery",
  });

  return (
    <div className="page page--gallery">
      <PageHero
        eyebrow="Visual Archive"
        title={
          <>
            The E-Loader,
            <br />
            in <em>detail.</em>
          </>
        }
        lede="A complete visual collection of the MECHNIDO E-Loader. Genuine catalogue photography covering exterior angles, suspension geometry, LED lighting, and cargo utility."
        actions={
          <>
            <Button onClick={() => openBooking("MECHNIDO E-Loader")} variant="primary" size="lg">
              Book Now
            </Button>
            <Button onClick={openContact} variant="ghost" size="lg" icon="mail">
              Enquire About Assets
            </Button>
          </>
        }
        meta={[
          { label: "COLLECTION", value: "E-Loader Catalogue" },
          { label: "ASSETS", value: "Genuine Photography" },
          { label: "VARIANTS", value: "05 Colour Schemes" },
          { label: "SOURCE", value: "MECHNIDO Official" },
        ]}
        variant="gallery"
      >
        <div className="product-hero-visual" data-reveal>
          <img
            src={asset("images/vehicle/gallery-front.webp")}
            alt="MECHNIDO E-Loader Front View"
            className="product-hero-visual__vehicle"
          />
          <div className="product-hero-visual__meta">
            <span>Exterior Archive</span>
            <span className="mono-label">GENUINE MECHNIDO GALLERY</span>
          </div>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Catalogue Archive"
            title={
              <>
                Captured in <em>focus.</em>
              </>
            }
            copy="Click any image to inspect high-resolution details from the MECHNIDO E-Loader catalogue."
          />
          <GalleryGrid />
        </div>
      </section>

      <TechnicalCatalogue />

      <section className="section" id="films">
        <div className="container">
          <SectionHeading
            eyebrow="Film Room"
            title={
              <>
                Cinematic <em>movement.</em>
              </>
            }
            copy="AI-generated cinematic videos showcasing the E-Loader in motion across architectural studio and urban environments."
          />
          <VideoGallery />
        </div>
      </section>
    </div>
  );
}
