import Icon from "../../components/Icon";
import SectionHeading from "../../components/SectionHeading";
import { company } from "../../data/site";

const timeline = [
  {
    year: "2018",
    title: "MECHNIDO is established",
    copy: "M/S MECHNIDO begins in Coimbatore, Tamil Nadu, with a focus on engineering, fabrication and a more sustainable future.",
  },
  {
    year: "2023",
    title: "A growing enterprise",
    copy: "The official MECHNIDO website reports four years of experience, an energetic young team and ISO 9001:2015 certification.",
  },
  {
    year: "2025",
    title: "Knowledge in motion",
    copy: "MECHNIDO is reported as an industry partner to a student-built six-seater electric campus vehicle at Sri Ramakrishna Engineering College.",
  },
  {
    year: "Today",
    title: "Mobility, manufacturing, learning",
    copy: "The company continues to work across electric vehicles, precision engineering and the Seed edu-tech platform.",
  },
];

export default function AboutStory() {
  return (
    <section className="about-story section">
      <div className="container">
        <SectionHeading
          eyebrow="The company"
          title={
            <>
              Engineering with a <em>long view.</em>
            </>
          }
          copy="MECHNIDO is a promising enterprise in the electric vehicle industry, with a strong commitment to driving innovation and contributing to a sustainable future."
        />

        <div className="about-story__grid">
          <div className="about-story__main" data-reveal>
            <p className="about-story__lead">
              Established in 2018 in Coimbatore, MECHNIDO is dedicated to manufacturing high-quality electric
              vehicles that offer exceptional performance and efficiency.
            </p>
            <p>
              The company's team of skilled engineers, designers and visionaries works to develop electric
              vehicles that prioritise reliability and customer satisfaction. Alongside this, MECHNIDO provides
              precision components and tooling solutions, and runs Seed — an edu-tech platform for practical
              learning.
            </p>
            <p>
              This is a company shaped by more than one discipline. Manufacturing gives it an understanding of
              material and process. Mobility gives it a direction. Education gives it a way to share capability
              with the next generation.
            </p>
            <a className="text-link" href="https://www.mechnido.com/about" target="_blank" rel="noreferrer">
              Read the official company profile
              <Icon name="arrowUpRight" size={16} />
            </a>
          </div>

          <aside className="about-story__aside" data-reveal>
            <span className="mono-label">AT A GLANCE</span>
            <div>
              <span>Legal name</span>
              <strong>{company.legalName}</strong>
            </div>
            <div>
              <span>Established</span>
              <strong>{company.established}</strong>
            </div>
            <div>
              <span>Home</span>
              <strong>Coimbatore, Tamil Nadu</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>Electric mobility, precision engineering, education</strong>
            </div>
            <div>
              <span>Certification</span>
              <strong>ISO 9001:2015 mark displayed</strong>
            </div>
          </aside>
        </div>

        <div className="about-timeline">
          {timeline.map((entry) => (
            <article className="timeline-item" key={entry.year} data-reveal>
              <span className="timeline-item__year">{entry.year}</span>
              <span className="timeline-item__line" aria-hidden="true" />
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
