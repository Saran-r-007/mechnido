import GalleryGrid from "../../components/GalleryGrid";
import SectionHeading from "../../components/SectionHeading";
import VideoGallery from "../../components/VideoGallery";

export default function HomeGallery() {
  return (
    <>
      <section className="home-gallery section">
        <div className="container">
          <SectionHeading
            eyebrow="Visual journal"
            title={
              <>
                A brand in the <em>making.</em>
              </>
            }
            copy="Original visual studies that explore MECHNIDO's world of precision, electric movement and place. These are creative assets, not company photography."
            className="home-gallery__heading"
          />
          <GalleryGrid />
          <div className="home-gallery__foot" data-reveal>
            <span className="mono-label">MECHNIDO VISUAL STUDIES / 2026</span>
            <p>Open any study for a closer look. Use the arrow keys to move through the series.</p>
          </div>
        </div>
      </section>

      <section className="home-films section" id="films">
        <div className="container">
          <SectionHeading
            eyebrow="Film room"
            tone="light"
            title={
              <>
                Stories in <em>motion.</em>
              </>
            }
            copy="A cinematic film programme is in development for the E-Loader and the MECHNIDO story. The concepts below show the visual direction; final AI-generated films will be published only when approved."
            className="home-films__heading"
          />
          <VideoGallery />
        </div>
      </section>
    </>
  );
}
