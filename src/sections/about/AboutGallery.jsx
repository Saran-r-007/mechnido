import GalleryGrid from "../../components/GalleryGrid";
import SectionHeading from "../../components/SectionHeading";

export default function AboutGallery() {
  return (
    <section className="about-gallery section">
      <div className="container">
        <SectionHeading
          eyebrow="Visual journal"
          title={
            <>
              A closer <em>look.</em>
            </>
          }
          copy="Original MECHNIDO visual studies exploring the themes behind the company: precision, electric movement, place and process."
          className="about-gallery__heading"
        />
        <GalleryGrid />
        <p className="about-gallery__note" data-reveal>
          These are creative studies, not photographs of MECHNIDO people or facilities. Genuine company imagery
          can be added when supplied and approved.
        </p>
      </div>
    </section>
  );
}
