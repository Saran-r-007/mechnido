import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { asset } from "../../utils/asset";

export default function AboutRecognition() {
  return (
    <section className="about-recognition section">
      <div className="container">
        <SectionHeading
          eyebrow="Recognition & accreditation"
          tone="light"
          title={
            <>
              Verified, not <em>invented.</em>
            </>
          }
          copy="We only present credentials and milestones that can be traced to MECHNIDO's official material or published reporting."
          className="about-recognition__heading"
        />

        <div className="recognition-grid">
          <article className="recognition-card recognition-card--logo" data-reveal>
            <img src={asset("images/accreditation-startup.png")} alt="ISO 9001:2015 certified company mark" loading="lazy" />
            <div>
              <span className="mono-label">ACCREDITATION</span>
              <h3>ISO 9001:2015</h3>
              <p>
                The ISO 9001:2015 certification mark is displayed on MECHNIDO's official About page. Certification
                scope and issuing body can be confirmed with the company.
              </p>
            </div>
          </article>

          <article className="recognition-card recognition-card--logo" data-reveal>
            <img src={asset("images/accreditation-msme.png")} alt="Government of India MSME mark" loading="lazy" />
            <div>
              <span className="mono-label">REGISTRATION</span>
              <h3>MSME</h3>
              <p>
                The Ministry of Micro, Small & Medium Enterprises mark is displayed in MECHNIDO's official
                accreditation section.
              </p>
            </div>
          </article>

          <article className="recognition-card recognition-card--story" data-reveal>
            <span className="mono-label">INDUSTRY CONTRIBUTION / 2025</span>
            <h3>Helping the next generation build electric.</h3>
            <p>
              Mobility Outlook reported that a seven-member student team at Sri Ramakrishna Engineering College,
              Coimbatore, built a six-seater battery-powered campus vehicle with MECHNIDO as industry partner.
            </p>
            <a
              className="text-link"
              href="https://www.mobilityoutlook.com/features/young-minds-seasoned-mentors-power-the-quiet-revolution-of-e-mobility/"
              target="_blank"
              rel="noreferrer"
            >
              Read the published report
              <Icon name="arrowUpRight" size={16} />
            </a>
          </article>
        </div>

        <p className="about-recognition__note" data-reveal>
          No awards, certifications, prices or performance figures have been invented for this website. Anything
          not confirmed by MECHNIDO is marked as awaiting company confirmation.
        </p>
      </div>
    </section>
  );
}
